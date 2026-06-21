let headroomCompress;
let headroomLoaded = false;

function loadHeadroom() {
    if (headroomLoaded) {
        return;
    }
    headroomLoaded = true;
    try {
        headroomCompress = require('headroom-ai').compress;
    } catch (err) {
        headroomCompress = null;
    }
}

async function compressMessages(messages, opts = {}) {
    loadHeadroom();
    if (headroomCompress) {
        try {
            return await headroomCompress(messages, opts);
        } catch (err) {
            console.warn(
                'headroom-ai compress failed, falling back to text shrinker.',
                err.message || err,
            );
        }
    }

    return messages.map((message) => {
        if (typeof message === 'string') {
            return message.slice(0, 200);
        }

        if (message && typeof message.content !== 'undefined') {
            return {
                ...message,
                content: String(message.content).slice(0, 200),
            };
        }

        return message;
    });
}

module.exports = { compressMessages };
