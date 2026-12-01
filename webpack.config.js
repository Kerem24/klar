const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
    mode: 'development',
    entry: './src/index.js',
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: 'bundle.[contenthash].js',
        clean: true, // Cleans the /dist folder before each build
    },
    devServer: {
        static: {
            directory: path.join(__dirname, 'dist'),
        },
        port: 3000,
        open: true, // Automatically opens the browser
        hot: true,  // Enables Hot Module Replacement (HMR)
    },
    module: {
        rules: [
            {
                test: /\.css$/i,
                // Loaders execute right-to-left: css-loader resolves imports, style-loader injects into DOM
                use: ['style-loader', 'css-loader'],
            },
        ],
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: './src/index.html', // Ensure this HTML file exists in your src folder
        }),
    ],
};