const path = require('path');

module.exports = {
    mode: 'development',
    entry: './src/app.js',
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: 'lumincoin.js',
        clean: true,
    },
    devServer: {
        static: '.',
        compress: true,
        port: 9000,

    },
};