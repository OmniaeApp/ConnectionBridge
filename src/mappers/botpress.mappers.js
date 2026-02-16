function toBotpressAvailabilityPayload(upstreamJson) {
  return {
    ok: true,
    source: "travelnext",
    data: upstreamJson
  };
}

module.exports = { toBotpressAvailabilityPayload };
