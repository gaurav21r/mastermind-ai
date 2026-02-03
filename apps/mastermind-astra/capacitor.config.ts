import type {CapacitorConfig} from '@capacitor/cli';

let config: CapacitorConfig;

const baseConfig: CapacitorConfig = {
    appId: 'com.mastermind.ai',
    appName: 'Mastermind AI',
    webDir: 'out',
    plugins: {
        FirebaseAuthentication: {
            skipNativeAuth: false,
            providers: ['google.com'],
        },
        LocalNotifications: {
            smallIcon: 'ic_stat_icon_config_sample',
            iconColor: '#488AFF',
            sound: 'beep.wav',
        },
    },
};

switch (process.env.CAP_ENV) {
    case 'dev':
        config = {
            ...baseConfig,
            server: {
                url: 'http://localhost:3000',
                cleartext: true,
            },
        };
        break;
    default:
        config = {
            ...baseConfig,
        };
        break;
}

export default config;
