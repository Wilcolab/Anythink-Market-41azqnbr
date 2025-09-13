/**
 * Converts a string to camelCase format.
 * Handles space, hyphen, and underscore separators.
 * Preserves capitalization of subsequent words (except first word is lowercase).
 * Throws descriptive errors for non-string inputs.
 * Handles edge cases: empty string, single character, multiple separators, mixed separators, numbers.
 *
 * @param {string} input
 * @returns {string}
 */
function toCamelCase(input) {
    if (typeof input !== 'string') {
        throw new Error('Input must be a string');
    }
    if (input === '') return '';

    // Split by space, hyphen, or underscore (one or more)
    const words = input
        .split(/[\s-_]+/)
        .filter(Boolean); // Remove empty strings from multiple separators

    if (words.length === 0) return '';

    // If already camelCase (no separators), return normalized
    if (words.length === 1) {
        // Lowercase first character, preserve rest
        return words[0].charAt(0).toLowerCase() + words[0].slice(1);
    }

    // Build camelCase string
    return (
        words[0].charAt(0).toLowerCase() + words[0].slice(1) +
        words
            .slice(1)
            .map(word =>
                word.charAt(0).toUpperCase() + word.slice(1)
            )
            .join('')
    );
}

// Example usage:
// console.log(toCamelCase("hello world")); // "helloWorld"
// console.log(toCamelCase("Hello-World")); // "helloWorld"
// console.log(toCamelCase("hello_world")); // "helloWorld"
// console.log(toCamelCase("")); // ""
// console.log(toCamelCase("a")); // "a"
// console.log(toCamelCase("alreadyCamelCase")); // "alreadyCamelCase"
// console.log(toCamelCase("foo--bar__baz  qux")); // "fooBarBazQux"
// console.log(toCamelCase("user_123_name")); // "user123Name"
// toCamelCase(null); // throws Error
// toCamelCase(123); // throws Error

module.exports = toCamelCase;