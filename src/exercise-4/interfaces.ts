export interface IUser {
    name: string,
    email: string,
    age: number,
    password: string,
    type: string,
    isActive: boolean,
    isAdmin: boolean,
    hasPermissions: boolean,
    metadata: string | null
}

export interface ICredentials {
    username: string,
    password: string
}

export interface ISettings {
    notificationsEnabled: boolean
    language: string,
    theme: string,
    timeZone: string
}

export interface IEvent {
    type: string,
    action: () => {}
}

export interface ITransaction {
    amount: number,
    valid: boolean
}