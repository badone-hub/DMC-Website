(() => {
  const config = window.DMC_CONFIG || {};
  const pageRoot = document.body.dataset.pageRoot || '';
  const apiBase = (config.apiBaseUrl || '').replace(/\/+$/, '');
  const apiEnabled = Boolean(apiBase);
  const status = (id, message, kind = '') => {
    const node = document.getElementById(id);
    if (!node) return;
    node.textContent = message;
    node.className = `auth-status ${kind}`.trim();
  };
  const apiRequest = async (path, payload, token) => {
    const headers = { 'Content-Type': 'application/json', 'Accept': 'application/json' };
    if (token) headers.Authorization = `Bearer ${token}`;
    const response = await fetch(`${apiBase}/api${path}`, {
      method: 'POST', headers, body: JSON.stringify(payload)
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.detail || 'The request could not be completed.');
    return data;
  };

  const register = document.getElementById('registerForm');
  if (register) register.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!apiEnabled) {
      status('registerStatus', 'Registration is not active yet. Deploy the DMC backend and set apiBaseUrl in assets/js/config.js.', 'error');
      return;
    }
    const form = new FormData(register);
    const button = register.querySelector('button[type="submit"]');
    button.disabled = true;
    try {
      const result = await apiRequest('/auth/register', {
        full_name: form.get('full_name'), email: form.get('email'), password: form.get('password'), account_type: form.get('account_type')
      });
      status('registerStatus', result.message || 'Registration received. Your account is pending administrator approval.', 'success');
      register.reset();
    } catch (error) {
      status('registerStatus', error.message, 'error');
    } finally { button.disabled = false; }
  });

  const login = document.getElementById('loginForm');
  if (login) login.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!apiEnabled) {
      status('loginStatus', 'Sign-in is not active yet. Deploy the DMC backend and set apiBaseUrl in assets/js/config.js.', 'error');
      return;
    }
    const form = new FormData(login);
    const button = login.querySelector('button[type="submit"]');
    button.disabled = true;
    try {
      const result = await apiRequest('/auth/login', {
        email: form.get('email'), password: form.get('password')
      });
      sessionStorage.setItem('dmc_member_token', result.access_token);
      status('loginStatus', 'Signed in successfully.', 'success');
      document.getElementById('memberWelcome').textContent = `Signed in as ${result.user.full_name}. Account status: ${result.user.status}.`;
      document.getElementById('memberPanel').hidden = false;
      login.reset();
    } catch (error) {
      status('loginStatus', error.message, 'error');
    } finally { button.disabled = false; }
  });
  const logout = document.getElementById('logoutButton');
  if (logout) logout.addEventListener('click', () => {
    sessionStorage.removeItem('dmc_member_token');
    document.getElementById('memberPanel').hidden = true;
    status('loginStatus', 'You have signed out.', 'success');
  });

  // Optional video and audio assets are configured in assets/js/config.js.
  document.querySelectorAll('[data-media-slot]').forEach((slot) => {
    const key = slot.getAttribute('data-media-slot');
    const url = config.media && config.media[key];
    if (!url) return;
    let media;
    if (/youtube\.com|youtu\.be|vimeo\.com/.test(url)) {
      const frame = document.createElement('iframe');
      const youtube = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
      const vimeo = url.match(/vimeo\.com\/(\d+)/);
      frame.src = youtube ? `https://www.youtube-nocookie.com/embed/${youtube[1]}` :
        (vimeo ? `https://player.vimeo.com/video/${vimeo[1]}` : url);
      frame.title = 'DMC video player'; frame.loading = 'lazy';
      frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      frame.allowFullscreen = true; frame.className = 'media-frame'; media = frame;
    } else {
      const video = document.createElement('video');
      video.src = url; video.controls = true; video.preload = 'metadata';
      video.playsInline = true; video.className = 'media-frame'; media = video;
    }
    slot.replaceChildren(media);
  });
  document.querySelectorAll('[data-audio-slot]').forEach((slot) => {
    const key = slot.getAttribute('data-audio-slot');
    const url = config.media && config.media[key];
    if (!url) return;
    const audio = document.createElement('audio');
    audio.src = url; audio.controls = true; audio.preload = 'none'; audio.className = 'audio-frame';
    slot.replaceChildren(audio);
  });

  // Persistent DMC conversational agent, available throughout the site.
  if (!document.querySelector('.assistant-launcher')) {
    const assetRoot = document.body.dataset.assetRoot || 'assets/';
    const launcher = document.createElement('button');
    launcher.className = 'assistant-launcher'; launcher.type = 'button';
    launcher.setAttribute('aria-expanded', 'false'); launcher.setAttribute('aria-label', 'Open DMC AI assistant');
    const avatar = document.createElement('img'); avatar.src = assetRoot + 'images/dmc-ai-assistant.svg'; avatar.alt = '';
    const launcherText = document.createElement('span'); launcherText.textContent = 'DMC AI';
    launcher.append(avatar, launcherText);
    const panel = document.createElement('section'); panel.className = 'assistant-panel'; panel.hidden = true;
    panel.setAttribute('aria-label', 'DMC AI conversational assistant');
    const head = document.createElement('div'); head.className = 'assistant-head';
    const headAvatar = document.createElement('img'); headAvatar.src = assetRoot + 'images/dmc-ai-assistant.svg'; headAvatar.alt = '';
    const identity = document.createElement('div');
    identity.innerHTML = '<strong>DMC AI Assistant</strong><br><small>Digital Markup Come for you</small>';
    const close = document.createElement('button'); close.type = 'button'; close.textContent = '×'; close.setAttribute('aria-label','Close assistant');
    head.append(headAvatar, identity, close);
    const transcript = document.createElement('div'); transcript.className = 'assistant-transcript'; transcript.setAttribute('aria-live','polite');
    const welcome = document.createElement('div'); welcome.className = 'assistant-message assistant-bot';
    welcome.textContent = 'Welcome to DMC for You. Ask me about our projects, applications, publications, training or member access.';
    transcript.append(welcome);
    const shortcuts = document.createElement('div'); shortcuts.className = 'assistant-actions';
    [['Projects','portfolio.html'],['Publications','ebooks.html'],['Member access','access.html']].forEach(([label,href])=>{
      const a=document.createElement('a'); a.href=pageRoot+href; a.textContent=label; shortcuts.append(a);
    });
    const form = document.createElement('form'); form.className = 'assistant-compose';
    const input = document.createElement('textarea'); input.rows=2; input.maxLength=2000; input.required=true;
    input.placeholder='Ask DMC AI a question…'; input.setAttribute('aria-label','Your message');
    const send = document.createElement('button'); send.type='submit'; send.textContent='Send';
    form.append(input,send);
    const note=document.createElement('p'); note.className='assistant-disclaimer';
    note.textContent = apiEnabled ? 'AI responses use DMC website knowledge. Avoid sharing passwords or private information.' : 'Live AI is awaiting backend configuration. You can still browse the links above.';
    panel.append(head,transcript,shortcuts,form,note);
    document.body.append(launcher,panel);
    const history=[];
    const toggle=(open)=>{panel.hidden=!open;launcher.setAttribute('aria-expanded',String(open));if(open)input.focus();};
    launcher.addEventListener('click',()=>toggle(panel.hidden)); close.addEventListener('click',()=>toggle(false));
    const addMessage=(content,kind)=>{const node=document.createElement('div');node.className=`assistant-message ${kind}`;node.textContent=content;transcript.append(node);transcript.scrollTop=transcript.scrollHeight;return node;};
    form.addEventListener('submit',async(event)=>{
      event.preventDefault(); const message=input.value.trim(); if(!message)return;
      addMessage(message,'assistant-user'); input.value=''; send.disabled=true;
      if(!apiEnabled){addMessage('The conversational service is not connected yet. Please use Contact for assistance until the DMC backend is deployed and configured.','assistant-bot');send.disabled=false;return;}
      const waiting=addMessage('DMC AI is preparing a response…','assistant-bot');
      try{
        const response=await fetch(`${apiBase}/api/assistant/chat`,{
          method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},
          body:JSON.stringify({message,history:history.slice(-6),page:document.title})
        });
        const data=await response.json().catch(()=>({}));
        if(!response.ok)throw new Error(data.detail||'The assistant is temporarily unavailable.');
        waiting.textContent=data.answer;
        history.push({role:'user',content:message},{role:'assistant',content:data.answer});
        if(history.length>8)history.splice(0,history.length-8);
      }catch(error){waiting.textContent=error.message;}
      finally{send.disabled=false;input.focus();transcript.scrollTop=transcript.scrollHeight;}
    });
  }
})();