import dotenv from 'dotenv'
dotenv.config()

if (process.env.CI !== 'true') {
    dotenv.config({path:'./env/.env'})
    console.log('Running in local environment')
} else {
    console.log('Running in CI environment')
}

const requiredVars = ['USER_NAME', 'USER_PASSWORD', 'BASE_URL']

requiredVars.forEach(varName => {
    if (!process.env[varName]) {
        throw new Error(`Required variable is missing: ${varName}`)
    }
})

export const USERNAME = process.env.USER_NAME!
export const PASSWORD = process.env.USER_PASSWORD!
export const URL = process.env.BASE_URL!