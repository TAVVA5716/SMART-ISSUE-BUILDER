/**
 * checkSimilarity.js
 * 
 * This function compares a new title against a list of existing titles.
 * It uses a simple word-overlap logic.
 * 
 * Logic:
 * 1. Convert titles to lowercase and split into words.
 * 2. Remove common "stop words" (like "the", "a", "is") to focus on important keywords.
 * 3. Count how many meaningful words appear in both titles.
 * 4. If enough words match, we consider it "similar".
 */

export function checkForSimilarIssues(newTitle, existingIssues) {
    if (!newTitle || !existingIssues || existingIssues.length === 0) return null;

    const stopWords = ['the', 'a', 'an', 'is', 'are', 'not', 'in', 'on', 'at', 'to', 'for', 'of', 'with'];

    // Helper to clean and split text
    const getWords = (text) => {
        return text.toLowerCase()
            .replace(/[^\w\s]/g, '') // remove punctuation
            .split(/\s+/)
            .filter(word => word.length > 2 && !stopWords.includes(word));
    };

    const newTitleWords = getWords(newTitle);

    for (const issue of existingIssues) {
        const existingTitleWords = getWords(issue.title);

        // Count matches
        let matchCount = 0;
        newTitleWords.forEach(word => {
            if (existingTitleWords.includes(word)) {
                matchCount++;
            }
        });

        // Threshold: If 2 or more important words match, return this issue
        if (matchCount >= 2) {
            return issue; // Return the first similar issue found
        }
    }

    return null; // No similarity found
}
