window.MOODS = [
  { id: "happy", label: "Happy", svg: faceSVG("happy") },
  { id: "calm", label: "Calm", svg: faceSVG("calm") },
  { id: "neutral", label: "Neutral", svg: faceSVG("neutral") },
  { id: "tired", label: "Tired", svg: faceSVG("tired") },
  { id: "anxious", label: "Anxious", svg: faceSVG("anxious") },
  { id: "sad", label: "Sad", svg: faceSVG("sad") },
  { id: "angry", label: "Angry", svg: faceSVG("angry") },
  { id: "overwhelmed", label: "Overwhelmed", svg: faceSVG("overwhelmed") },
  { id: "excited", label: "Excited", svg: faceSVG("excited") },
  { id: "low", label: "Low Energy", svg: faceSVG("low") }
];

function faceSVG(type){
  return `
  <svg class="face" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="32" r="26" stroke="rgba(255,255,255,.92)" stroke-width="3"/>
    ${eyes(type)}
    ${mouth(type)}
    ${extras(type)}
  </svg>
  `;
}

function eyes(type){
  if(type === "tired" || type === "low"){
    return `
      <path d="M20 28 Q24 26 28 28" stroke="rgba(255,255,255,.92)" stroke-width="3" stroke-linecap="round"/>
      <path d="M36 28 Q40 26 44 28" stroke="rgba(255,255,255,.92)" stroke-width="3" stroke-linecap="round"/>
    `;
  }
  if(type === "anxious" || type === "overwhelmed"){
    return `
      <circle cx="24" cy="28" r="3.5" stroke="rgba(255,255,255,.92)" stroke-width="3"/>
      <circle cx="40" cy="28" r="3.5" stroke="rgba(255,255,255,.92)" stroke-width="3"/>
    `;
  }
  return `
    <circle cx="24" cy="28" r="3" fill="rgba(255,255,255,.92)"/>
    <circle cx="40" cy="28" r="3" fill="rgba(255,255,255,.92)"/>
  `;
}

function mouth(type){
  if(type === "happy") return `<path d="M22 38 Q32 48 42 38" stroke="rgba(255,255,255,.92)" stroke-width="3" stroke-linecap="round"/>`;
  if(type === "calm") return `<path d="M24 40 Q32 44 40 40" stroke="rgba(255,255,255,.92)" stroke-width="3" stroke-linecap="round"/>`;
  if(type === "neutral") return `<path d="M24 42 H40" stroke="rgba(255,255,255,.92)" stroke-width="3" stroke-linecap="round"/>`;
  if(type === "sad") return `<path d="M22 46 Q32 38 42 46" stroke="rgba(255,255,255,.92)" stroke-width="3" stroke-linecap="round"/>`;
  if(type === "angry") return `<path d="M24 44 Q32 40 40 44" stroke="rgba(255,255,255,.92)" stroke-width="3" stroke-linecap="round"/>`;
  if(type === "tired") return `<path d="M26 44 Q32 42 38 44" stroke="rgba(255,255,255,.92)" stroke-width="3" stroke-linecap="round"/>`;
  if(type === "anxious") return `<path d="M30 44 Q32 46 34 44" stroke="rgba(255,255,255,.92)" stroke-width="3" stroke-linecap="round"/>`;
  if(type === "overwhelmed") return `<path d="M28 44 Q32 50 36 44" stroke="rgba(255,255,255,.92)" stroke-width="3" stroke-linecap="round"/>`;
  if(type === "excited") return `<path d="M24 38 Q32 52 40 38" stroke="rgba(255,255,255,.92)" stroke-width="3" stroke-linecap="round"/>`;
  if(type === "low") return `<path d="M24 46 Q32 45 40 46" stroke="rgba(255,255,255,.92)" stroke-width="3" stroke-linecap="round"/>`;
  return `<path d="M24 42 H40" stroke="rgba(255,255,255,.92)" stroke-width="3" stroke-linecap="round"/>`;
}

function extras(type){
  if(type === "angry"){
    return `
      <path d="M18 22 L30 26" stroke="rgba(255,255,255,.92)" stroke-width="3" stroke-linecap="round"/>
      <path d="M46 22 L34 26" stroke="rgba(255,255,255,.92)" stroke-width="3" stroke-linecap="round"/>
    `;
  }
  if(type === "anxious"){
    return `<path d="M22 20 Q32 14 42 20" stroke="rgba(255,255,255,.55)" stroke-width="3" stroke-linecap="round"/>`;
  }
  if(type === "overwhelmed"){
    return `
      <path d="M18 50 Q22 46 26 50 T34 50 T42 50" stroke="rgba(255,255,255,.55)" stroke-width="3" stroke-linecap="round"/>
    `;
  }
  if(type === "excited"){
    return `
      <path d="M20 22 Q24 18 28 22" stroke="rgba(255,255,255,.92)" stroke-width="3" stroke-linecap="round"/>
      <path d="M36 22 Q40 18 44 22" stroke="rgba(255,255,255,.92)" stroke-width="3" stroke-linecap="round"/>
    `;
  }
  if(type === "sad"){
    return `<path d="M44 38 Q46 42 44 46" stroke="rgba(255,255,255,.55)" stroke-width="3" stroke-linecap="round"/>`;
  }
  return "";
}