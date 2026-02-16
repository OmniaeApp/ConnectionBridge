const {postAvailabilityToTrawex} = require("../services/trawex.service");
const {toBotpressAvailabilityPayload } = require("../mappers/botpress.mappers");


async function availabilityPost(request,response){
    const upstream = await postAvailabilityToTrawex({
        botpressPayload: request.body || {},
        requestId: request.requestId
    });
    res.json(toBotpressAvailabilityPayload(upstream, { requestId: req.requestId }));
}

module.exports = { availabilityPost };