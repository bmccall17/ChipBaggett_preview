
const modal = document.querySelector('#modal');
const body = document.querySelector('#modal-body');
const panels = {
 review: '<p class="eyebrow">DESIGN PREVIEW · NOVEMBER 2026</p><h2>Shared Ground, developed.</h2><p>This preview follows the November 21 page plan. Explore Welcome, About, Practice / Contact, Contemplations, and Books using the main navigation.</p><p>The supplied bio and cover inform draft copy and imagery. Chip’s approval is still needed for public copy, current practice details, selected quotations, library pieces, and media.</p><p>The Books page includes the supplied retail sample in a working audio player. The welcome video and reader responses remain labeled placeholders. The sample transcript still needs Chip’s review. Full audiobook files are held privately. The publishing portal is an interactive design demonstration. The Books page also has an interactive purchase and listening preview; payments and full-book delivery are not connected. <a class="text-link" href="commerce-review.html">Compare ecommerce options</a></p>',
 welcome: '<p class="eyebrow">WELCOME VIDEO PREVIEW</p><h2>A welcome from Chip</h2><p>A short, personal greeting will appear here when an approved video is ready. A deliberate play control will let visitors choose when to listen.</p><a class="text-link" href="about.html">Meet Chip</a>',
 writing: '<p class="eyebrow">CONTEMPLATION · LAYOUT PREVIEW</p><h2>A place for a quiet reflection</h2><p class="note">Title, final writing, and publication choice to be supplied.</p><p>The reading view will offer a clear title, an optional introduction, and a comfortable column of text. If Chip records the piece, its player will sit alongside a readable text version.</p>',
 audio: '<p class="eyebrow">AUDIO · LAYOUT PREVIEW</p><h2>A few minutes in good company</h2><p>A mobile-friendly player will appear here when the recording is selected and approved.</p><details open><summary>Read the text version</summary><p>The checked transcript of the recording will appear here.</p></details>',
 sample: '<p class="eyebrow">RETAIL SAMPLE · PREVIEW</p><h2>A Companion in Difficult Moments</h2><p>The supplied retail sample is 4 minutes, 32 seconds and is available on the Books page. <a class="text-link" href="books.html#sample">Play the sample</a>. The transcript still needs review.</p><p class="note">The full audiobook is retained as private source material.</p>',
 payment: '<p class="eyebrow">EXISTING CLIENTS</p><h2>Service payments</h2><p>This space will link to the existing service-payment route once Chip confirms it. No payment is taken by this design preview.</p>',
 credits: '<h2>Images in this preview</h2><p>Chip’s portrait and the Waking Up Together cover come from the existing site. The new audiobook cover was supplied by Chip. The landscape is an illustration from the earlier concepts.</p><p>The audience photograph is illustrative and does not depict Chip’s clients or events. <a class="text-link" href="https://www.pexels.com/photo/people-sitting-in-circle-during-group-therapy-7925558/">View the Pexels source</a></p>'
};
const portalViews = {
 content: '<label>Welcome headline<input value="A companion for the journey of being human."></label><label>Welcome introduction<textarea>An invitation to explore our inner lives, make room for what we feel, and discover a deeper sense of connection.</textarea></label><label>Approved welcome video link<input type="url" placeholder="https://"></label>',
 piece: '<label>Piece title<input placeholder="Title of your contemplation"></label><label>Introduction<textarea placeholder="A few words to introduce the piece"></textarea></label><label>Writing or text version<textarea placeholder="Your writing or checked transcript"></textarea></label><label>Recording link<input type="url" placeholder="Approved audio URL"></label>',
 visits: '<h3>Visits & referrals</h3><p>After launch, the private dashboard will show visits and the places visitors arrive from.</p><p class="note">No analytics are connected to this design preview.</p>'
};
function portal() {
 return '<p class="eyebrow">PRIVATE PUBLISHING PORTAL · DESIGN DEMO</p><h2>Your work, in your words.</h2><p>Preview the limited editing workflow. These demo fields stay in this dialog and are not saved or published.</p><div class="portal-tabs"><button data-portal="content" aria-pressed="true">Revise a page</button><button data-portal="piece" aria-pressed="false">Add a contemplation</button><button data-portal="visits" aria-pressed="false">Visits & referrals</button></div><div id="portal-fields">'+portalViews.content+'</div><button class="button" id="demo-save">Preview save</button><p id="save-status" role="status"></p><details><summary>How publishing will work</summary><p>Choose the agreed page fields or add a piece, update text or media, check the preview, and save. A private sign-in and illustrated walkthrough will accompany the working portal.</p></details>';
}
document.addEventListener('click', event => {
 const opener=event.target.closest('[data-modal]');
 if(opener){body.innerHTML=opener.dataset.modal==='portal'?portal():panels[opener.dataset.modal];body.querySelector('h2').id='modal-title';modal.showModal();}
 if(event.target.closest('.close')||event.target===modal)modal.close();
 const filter=event.target.closest('[data-filter]');
 if(filter){document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===filter)));document.querySelectorAll('[data-kind]').forEach(row=>row.hidden=filter.dataset.filter!=='all'&&row.dataset.kind!==filter.dataset.filter);}
 const tab=event.target.closest('[data-portal]');
 if(tab){document.querySelectorAll('[data-portal]').forEach(b=>b.setAttribute('aria-pressed',String(b===tab)));document.querySelector('#portal-fields').innerHTML=portalViews[tab.dataset.portal];document.querySelector('#demo-save').hidden=tab.dataset.portal==='visits';document.querySelector('#save-status').textContent='';}
 if(event.target.closest('#demo-save'))document.querySelector('#save-status').textContent='Demo preview complete. Nothing has been saved or published.';
});

const sampleAudio = document.querySelector('#retail-sample');
if (sampleAudio) {
 sampleAudio.addEventListener('error', () => {
  const status = document.querySelector('#audio-status');
  status.hidden = false;
  status.textContent = 'The sample could not load. Please try the MP3 link above.';
 });
 document.addEventListener('play', event => {
  if (event.target instanceof HTMLMediaElement) document.querySelectorAll('audio').forEach(player => { if (player !== event.target) player.pause(); });
 }, true);
}
