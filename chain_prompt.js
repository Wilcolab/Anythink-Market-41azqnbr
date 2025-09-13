/**
 * Converts a string to kebab-case.
 * Handles spaces, underscores, hyphens, camelCase, PascalCase, and cleans up multiple separators.
 * Throws an error if input is not a string.
 * @param {string} input
 * @returns {string}
 */
function toKebabCase(input) {
    if (typeof input !== 'string') {
        throw new TypeError('Input must be a string');
    }
    if (input === '') return '';

    // Replace underscores and hyphens with spaces
    let str = input.replace(/[_\-]+/g, ' ');

    // Insert space before capital letters (for camelCase/PascalCase)
    str = str.replace(/([a-z0-9])([A-Z])/g, '$1 $2');

    // Convert to lowercase, trim, and split by spaces
    str = str
        .trim()
        .toLowerCase()
        .split(/\s+/)
        .filter(Boolean)
        .join('-');

    return str;
}

// Example usages:
// console.log(toKebabCase("hello world"));        // "hello-world"
// console.log(toKebabCase("helloWorld"));         // "hello-world"
// console.log(toKebabCase("Hello-World"));        // "hello-world"
// console.log(toKebabCase("hello_world"));        // "hello-world"
// console.log(toKebabCase("hello---world"));      // "hello-world"
// console.log(toKebabCase(""));                   // ""
// console.log(toKebabCase(null));                 // Throws error