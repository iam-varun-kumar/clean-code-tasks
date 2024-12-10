import { Credentials } from "./Credentials";
import { IEvent, ISettings } from "./interfaces";
import User from "./User";

export enum RegistrationStatus {
    INVALID= 'INVALID_USER',
    INVALID_USERNAME = 'INVALID_USERNAME',
    INVALID_PASSWORD = 'INVAID_PASSWORD',
    INVALID_EMAIL = 'INVALID_EMAIL',
    INVALID_AGE = 'Age not acceptable',
    SUCCESS = 'Success'
}

export class App {

    private static URL = 'https://clean-code/metadata'

    settings: ISettings

    constructor() {
        this.settings = {
            notificationsEnabled: true,
            language: "english",
            theme: "light",
            timeZone: "utc",
        }
    }
    
    public register(user: User){
        if(!App.URL) {
            return 'INVALID_URL_PROVIDED';
        }
        const defaultMetaData = this.fetchMetaData();
        if(!defaultMetaData || defaultMetaData.length < 5) {
            return 'Enough Data not found';
        }
        user.metadata = defaultMetaData;
        const status = this.validateUser(user);
        return status;
    }

    public login(credentials: Credentials): boolean {
        const validCredentials = credentials.validate();
        if(!validCredentials) {
            return false;
        }
        const isAuthenticated = credentials.authenticate();
        return isAuthenticated;
    }

    public updateSettings(settings: ISettings) {
        if(!settings) {
            return "INVALID_SETTINGS"
        }
        if(!settings.notificationsEnabled || !settings.language || !settings.theme || !settings.timeZone) {
            return 'MISSED SETTINGS PROPERTIES';
        }
        return this.saveSettings(settings);
    }

    public handleEvent(event: IEvent) {
        if (event.type === "click") {
            event.action();
        } else if (event.type === "hover") {
            event.action();
        } else if (event.type === "scroll") {
            event.action();
        } else {
            console.log("Unknown event");
        }
    }

    private fetchMetaData() {
        return 'Sample Data'
    }

    private validateUser(user: User): string {
        const MINIMUM_USERNAME_LENGTH = 3;
        const MINIMUM_PASSWORD_LENGTH = 8;
        const ELIGIBLE_AGE = 18
        
        if(user === null) {
            return RegistrationStatus.INVALID;
        }
        if(!user.name || user.name.length < MINIMUM_USERNAME_LENGTH) {
            return RegistrationStatus.INVALID_USERNAME;
        }
        if(!user.password || user.password.length < MINIMUM_PASSWORD_LENGTH) {
            return RegistrationStatus.INVALID_PASSWORD;
        }
        if(!user.email || user.email.indexOf('@') === -1) {
            return RegistrationStatus.INVALID_EMAIL;
        }
        if(!user.age || user.age < ELIGIBLE_AGE) {
            return RegistrationStatus.INVALID_AGE;
        }
    
        return RegistrationStatus.SUCCESS;
    }

    private saveSettings(settings: ISettings) {
        return settings ? "Settings saved successfully" : '';
    }
}