import User from "../../src/models/user"

declare namespace ViewTypes {
    type IndexViewParameters = {
        head: string
        title: string
        html: string
        protocol: string
        host: string
        originalUrl: string
        year: number
        version: string
        user: User
    }

    type StreamWidgetViewParameters = {
        head: string
        html: string
    }
}

export = ViewTypes
