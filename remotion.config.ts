import { Config } from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);

// Ensure Tailwind (PostCSS) is processed correctly by replacing the default CSS rule
Config.overrideWebpackConfig((currentConfiguration) => {
    const rules = currentConfiguration.module?.rules ?? [];

    // Filter out Remotion's default CSS rules (both .css and .module.css)
    const nonCssRules = rules.filter((rule) => {
        if (rule && typeof rule === 'object' && 'test' in rule) {
            const testRegex = rule.test as RegExp;
            // Convert regex to string to check if it matches css
            return !testRegex.toString().includes("css");
        }
        return true;
    });

    return {
        ...currentConfiguration,
        module: {
            ...currentConfiguration.module,
            rules: [
                ...nonCssRules,
                {
                    test: /\.css$/i,
                    use: [
                        "style-loader",
                        "css-loader",
                        {
                            loader: "postcss-loader",
                            options: {
                                postcssOptions: {
                                    plugins: [
                                        "@tailwindcss/postcss",
                                        "autoprefixer",
                                    ],
                                },
                            },
                        },
                    ],
                },
            ],
        },
    };
});
