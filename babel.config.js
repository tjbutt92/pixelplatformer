/**
 * Babel Configuration
 * 
 * Enables ES module transformation for Jest testing.
 */

module.exports = {
    presets: [
        [
            '@babel/preset-env',
            {
                targets: {
                    node: 'current'
                }
            }
        ]
    ]
};
