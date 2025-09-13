function toCamelCase(str) {
    return str
        .split(/[-_]/)
        .map((word, index) =>
            index === 0
                ? word.toLowerCase()
                : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
        )
        .join('');
}

// Example usage:
// console.log(toCamelCase("hello-world")); // "helloWorld"
// console.log(toCamelCase("foo_bar_baz")); // "fooBarBaz"