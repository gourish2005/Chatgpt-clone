export async function sendMsgToOpenAI(message) {
  const res = await fetch("https://api.openai.com/v1/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer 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`
    },
    body: JSON.stringify({
      model: "text-davinci-003",
      prompt: message,
      temperature: 0.7,
      max_tokens: 256,
      top_p: 1,
      frequency_penalty: 0,
      presence_penalty: 0
    }),
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error(`OpenAI API error: ${error}`);
  }

  const data = await res.json();
  return data.choices[0].text.trim();
}
