/*
 * assessment_analyzer.c
 *
 * Reads one or more CSV result files exported by the BullyGuard web game
 * (bullyguard_results.csv) and reports aggregate statistics on pre- and
 * post-game assessment scores, including average percentage improvement
 * across all players. Intended to be run by an educator after a class
 * session, on a folder of exported result files.
 *
 * Usage:
 *   gcc assessment_analyzer.c -o assessment_analyzer
 *   ./assessment_analyzer results1.csv results2.csv ...
 */

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int preScore;
    int postScore;
    int empathy;
    int courage;
    int awareness;
    int valid;
} PlayerResult;

/* Trims trailing newline/carriage return characters from a line. */
static void trim_newline(char *line) {
    size_t len = strlen(line);
    while (len > 0 && (line[len - 1] == '\n' || line[len - 1] == '\r')) {
        line[len - 1] = '\0';
        len--;
    }
}

/* Parses a single result CSV in the fixed Metric,Value format produced by game.js. */
static PlayerResult parse_result_file(const char *path) {
    PlayerResult result = {0, 0, 0, 0, 0, 0};
    FILE *fp = fopen(path, "r");
    if (!fp) {
        fprintf(stderr, "Warning: could not open %s\n", path);
        return result;
    }

    char line[256];
    int fieldsFound = 0;

    /* Skip header line */
    if (fgets(line, sizeof(line), fp) == NULL) {
        fclose(fp);
        return result;
    }

    while (fgets(line, sizeof(line), fp)) {
        trim_newline(line);
        char *comma = strchr(line, ',');
        if (!comma) continue;
        *comma = '\0';
        char *metric = line;
        int value = atoi(comma + 1);

        if (strcmp(metric, "Pre-Quiz Score (%)") == 0) { result.preScore = value; fieldsFound++; }
        else if (strcmp(metric, "Post-Quiz Score (%)") == 0) { result.postScore = value; fieldsFound++; }
        else if (strcmp(metric, "Empathy") == 0) { result.empathy = value; fieldsFound++; }
        else if (strcmp(metric, "Courage") == 0) { result.courage = value; fieldsFound++; }
        else if (strcmp(metric, "Awareness") == 0) { result.awareness = value; fieldsFound++; }
    }

    fclose(fp);
    result.valid = (fieldsFound == 5) ? 1 : 0;
    return result;
}

int main(int argc, char *argv[]) {
    if (argc < 2) {
        fprintf(stderr, "Usage: %s <result1.csv> [result2.csv ...]\n", argv[0]);
        return 1;
    }

    int count = 0;
    long sumPre = 0, sumPost = 0;
    long sumEmpathy = 0, sumCourage = 0, sumAwareness = 0;
    double sumImprovementPct = 0.0;
    int improvedCount = 0;

    for (int i = 1; i < argc; i++) {
        PlayerResult r = parse_result_file(argv[i]);
        if (!r.valid) {
            fprintf(stderr, "Skipping malformed file: %s\n", argv[i]);
            continue;
        }

        count++;
        sumPre += r.preScore;
        sumPost += r.postScore;
        sumEmpathy += r.empathy;
        sumCourage += r.courage;
        sumAwareness += r.awareness;

        if (r.preScore > 0) {
            double improvement = ((double)(r.postScore - r.preScore) / (double)r.preScore) * 100.0;
            sumImprovementPct += improvement;
            if (r.postScore > r.preScore) improvedCount++;
        } else if (r.postScore > 0) {
            sumImprovementPct += 100.0;
            improvedCount++;
        }

        printf("%-30s pre=%3d%%  post=%3d%%  empathy=%3d  courage=%3d  awareness=%3d\n",
               argv[i], r.preScore, r.postScore, r.empathy, r.courage, r.awareness);
    }

    if (count == 0) {
        fprintf(stderr, "No valid result files were processed.\n");
        return 1;
    }

    printf("\n--- Aggregate Report (%d players) ---\n", count);
    printf("Average pre-quiz score:  %.1f%%\n", (double)sumPre / count);
    printf("Average post-quiz score: %.1f%%\n", (double)sumPost / count);
    printf("Average improvement:     %.1f%%\n", sumImprovementPct / count);
    printf("Players who improved:    %d / %d\n", improvedCount, count);
    printf("Average empathy score:   %.1f / 100\n", (double)sumEmpathy / count);
    printf("Average courage score:   %.1f / 100\n", (double)sumCourage / count);
    printf("Average awareness score: %.1f / 100\n", (double)sumAwareness / count);

    return 0;
}
