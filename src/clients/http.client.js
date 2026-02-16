const {HttpError} = require('../utils/http-error');
const {env} = require('../config/env');
const http = require("http");
const https = require("https");

const httpAgent = new http.Agent({keepAlive:true, maxSockets:200});
const httpsAgent = new https.Agent({keepAlive:true, maxSockets:200});

function getAgent(urlObj){
    return urlObj.protocol === 'https' ? httpsAgent : httpAgent;
}

async function httpPostJson(url,{headers={},body,timeoutMs}={}){
    const finalTimeOut = timeoutMs ?? env.http.timeOutMs;
    const controller = new AbortController();
    const timer = setTimeout(()=>controller.abort(),finalTimeOut)
    try {
       const urlObj = new URL(url);
       const response = await fetch(urlObj,{
            method: 'POST',
            headers: {
                accept: "application/json",
                "content-type": "application/json",
                ...headers
            },
            body: JSON.stringify(body),
            signal: controller.signal,
            agent: getAgent(urlObj)
       });

       const contentType = response.headers.get("content-type") || "";
       const isJson = contentType.includes("application/json");
       const data = isJson ? await response.json().catch(()=> null) : await response.text().catch(()=> null);

       if(!response.ok){
        throw new HttpError(response.status,"Upstream request failed",{
            url,
            status:response.status,
            upstreamBody:data
        });
       }

       if(!isJson){
         throw new HttpError(502,"Upstream did not return JSON",{url,contentType,upstreamBody:data})
       }

       return data;
    } catch (error) {
        if(error.name === 'AbortError'){
            throw new HttpError(504,"Upstream timeout",{url,timeoutMs:finalTimeOut})
        }
    }finally{
        clearTimeout(timer);
    }
}

module.exports={
    httpPostJson
}