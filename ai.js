// Get free token from huggingface.co
const HF_TOKEN = 'hf_your_free_token_here';

async function generateQuestionWithAI(section) {
    const response = await fetch('https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${HF_TOKEN}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            inputs: `Generate a CAT ${section} multiple choice question with 4 options and mark the correct answer:`
        })
    });
    
    return await response.json();
}
