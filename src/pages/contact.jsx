import React from 'react'

 function Contact() {
  return (
    <div className='mt:1rem flex justify-center'>
        <h1 className='px-7 py-7 '>Page de contact👌 </h1>
    <form >
      <label htmlFor="name">Nom au complet</label>
      <input type="text" id='name' placeholder='Nom au complet' />
      <label htmlFor="name">Email</label>
      <input type="email" id='name' placeholder='Email' />
      <label htmlFor="message">Message</label>
      <textarea name="message" id="message" placeholder='Votre message'></textarea>
        <button type='submit'>Envoyer</button>


</form>
    
    </div>

  );
}
export default Contact;
