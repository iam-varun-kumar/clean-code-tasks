import { ICredentials } from "./interfaces"

export class Credentials {
    username: string
    password: string

    private MINIMUM_USERNAME_LENGTH = 5
    private MINIMUM_PASSWORD_LENGTH = 6

    constructor(credentials: ICredentials) {
        this.username = credentials.username
        this.password = credentials.password
    }

    public validate() {
        return this.validateUsername() && this.validatePassword();
    }

    public authenticate() {
        return true;
    }

    private validateUsername() {
        return this.username && this.username.length > this.MINIMUM_USERNAME_LENGTH;
    }

    private validatePassword() {
        return this.password && this.password.length > this.MINIMUM_PASSWORD_LENGTH;
    }

}