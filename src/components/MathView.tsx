import React from 'react';
import { Platform, View } from 'react-native';

let WebView: any = null;
if (Platform.OS !== 'web') {
  WebView = require('react-native-webview').WebView;
}

export default function MathView({ latex }: { latex: string }) {
  const html = `
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css" />
        <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.js"></script>
        <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/contrib/auto-render.min.js"
          onload="renderMathInElement(document.body);"></script>
      </head>
      <body style="margin:0;display:flex;align-items:center;justify-content:center;height:100%;">
        <div style="font-size:22px">\\[${latex}\\]</div>
      </body>
    </html>
  `;

  if (Platform.OS === 'web') {
    return (
      <View style={{ height: 90, marginVertical: 12, alignItems: 'center', justifyContent: 'center' }}>
        {React.createElement('iframe', {
          srcDoc: html,
          style: { width: '100%', height: '100%', border: 'none' },
          title: 'math',
        })}
      </View>
    );
  }

  return <WebView source={{ html }} style={{ height: 90, marginVertical: 12 }} />;
}