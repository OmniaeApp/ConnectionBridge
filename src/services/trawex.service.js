const {env} = require("../config/env");
const {httpPostJson } = require("../clients/http.client");

async function postAvailabilityToTrawex({botpressPayload,requestId}){
    const url = new URL(env.trawex.availabilityPath,env.trawex.baseUrl).toString();

    const upstreamBody={
        user_id: env.trawexAuth.userId,
        user_password: env.trawexAuth.userPassword,
        access: env.trawexAuth.access,
        ip_address: env.trawexAuth.ipAddress,
        ...botpressPayload
    }

    return httpPostJson(url,{
        headers:{"x-request-id":requestId},
        body: upstreamBody
    });
}

module.exports = { postAvailabilityToTrawex };
