(function(){
  const chatWrap = document.getElementById('chatWrap');
  const input = document.getElementById('chatInput');
  const send = document.getElementById('sendBtn');

  function appendBubble(text, who='user'){
    const div = document.createElement('div');
    div.className = 'message ' + (who==='user' ? 'user':'bot');
    div.textContent = text;
    chatWrap.appendChild(div);
    chatWrap.scrollTop = chatWrap.scrollHeight;
  }

  function botReply(userText){
    const replies = [
      'Got it! 🩺', 
      'Here to help ✨', 
      'Try our Premium plan for the full experience.',
      'Your data stays on-device in this demo.',
      'You can explore packages on the Get in Touch page.'
    ];
    const pick = replies[Math.floor(Math.random()*replies.length)];
    setTimeout(()=> appendBubble(pick, 'bot'), 600);
  }

  function sendMsg(){
    const text = (input.value || '').trim();
    if(!text) return;
    appendBubble(text, 'user');
    input.value='';
    botReply(text);
  }

  send?.addEventListener('click', sendMsg);
  input?.addEventListener('keydown', (e)=>{ if(e.key==='Enter') sendMsg(); });
})();
