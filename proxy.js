const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
const PORT = process.env.PORT || 3000;

// !!! 중요 !!!
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbylQAmlHdek0GkiVSVpXVKOjrfT2i2rnyWpd79vKbIma_3QPUGXcG_vXVPMijSFAXun5g/exec";

app.use('/api', createProxyMiddleware({
    target: GOOGLE_SCRIPT_URL,
    changeOrigin: true,
    pathRewrite: (path, req) => {
        // '/api' 경로를 제거하고 Google Apps Script URL의 기본 경로로 재작성합니다.
        // 예: /api?action=insert... -> ?action=insert...
        return path.replace('/api', '');
    },
    onProxyReq: (proxyReq, req, res) => {
        console.log('Proxying request to:', GOOGLE_SCRIPT_URL + req.url.replace('/api', ''));
    },
    onError: (err, req, res) => {
        console.error('Proxy error:', err);
        res.status(500).send('Proxy error: ' + err.message);
    }
}));

app.listen(PORT, () => {
    console.log(`Proxy server running on port ${PORT}`);
});
