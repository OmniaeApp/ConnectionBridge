const dotenv = require('dotenv');

dotenv.config();

function requireEnv(name,fallback){
    const v = process.env[name] ?? fallback;
    if(v === undefined || v === null || v === '')
        throw new Error(`Missing require env var = ${name}`);
    return v;
}

const env = {
    nodeEnv : process.env.NODE_ENV,
    port : Number(process.env.PORT),

    trawex: {
       baseUrl: requireEnv("TRAVELNEXT_BASE_URL", "https://travelnext.works"),
       availabilityPath: requireEnv("TRAVELNEXT_AVAILABILITY_PATH", "/api/aeroVE5/availability")
    },

    trawexAuth:{
        userId: requireEnv('TRAWEX_USER_ID'),
        userPassword: requireEnv('TRAWEX_USER_PASSWORD'),
        access: requireEnv('TRAWEX_ACCESS'),
        ipAddress: requireEnv('TRAWEX_IP_ADDRESS')
    },

    http:{
        timeOutMs: process.env.HTTP_TIMEOUT_MS ?? 15000
    }
}

module.exports={
    env
}