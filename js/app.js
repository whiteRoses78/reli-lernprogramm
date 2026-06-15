const LESSONS = [
  // Modul 1: Gewissen & Dilemma
  { id: 1, title: 'Was ist ein Dilemma?', module: 'gewissen' },
  { id: 2, title: 'Das Gewissen – die innere Stimme', module: 'gewissen' },
  { id: 3, title: 'Das Heinz-Dilemma', module: 'gewissen' },
  { id: 4, title: 'Wie Menschen über Richtig & Falsch denken', module: 'gewissen' },
  // Modul 2: Familie & Familienformen
  { id: 10, title: 'Was ist eigentlich Familie?', module: 'familie' },
  { id: 11, title: 'Kernfamilie & Großfamilie', module: 'familie' },
  { id: 12, title: 'Patchwork- & Stieffamilie', module: 'familie' },
  { id: 13, title: 'Regenbogenfamilie, Alleinerziehende & Adoption', module: 'familie' },
  { id: 14, title: 'Familienformen im Überblick', module: 'familie' },
];

function navigateToLesson(id) {
  document.getElementById('progress-bar-container').style.display = '';
  document.getElementById('sidebar').classList.remove('open');
  // Wiederholungs-Box ausblenden, sobald aktiv in eine Lektion navigiert wird
  // (Fokus aufs Lernen). Sie erscheint nur als Begruessung beim App-Start;
  // die dezenten Sidebar-Badges bleiben als Dauer-Erinnerung sichtbar.
  const reviewBox = document.getElementById('review-due');
  if (reviewBox) reviewBox.style.display = 'none';
  Progress.setLastLesson(id);
  if (Progress.getStatus(id) === 'not_started') {
    Progress.setStatus(id, 'in_progress');
  }
  const allItems = document.querySelectorAll('#sidebar li');
  allItems.forEach(li => li.classList.remove('active'));
  const activeItem = document.querySelector(`#sidebar li[data-lesson-id="${id}"]`);
  if (activeItem) activeItem.classList.add('active');
  Renderer.renderLesson(id);
  Renderer.renderSidebar(LESSONS);
  Renderer.renderProgressBar();
  const newActiveItem = document.querySelector(`#sidebar li[data-lesson-id="${id}"]`);
  if (newActiveItem) newActiveItem.classList.add('active');
}

document.addEventListener('DOMContentLoaded', () => {
  Renderer.renderSidebar(LESSONS);
  Renderer.renderProgressBar();
  const lastLesson = Progress.getLastLesson();
  navigateToLesson(lastLesson);
  // Begruessung: Faellig-Box NACH der initialen Navigation zeigen,
  // damit sie beim App-Start ueber der zuletzt geoeffneten Lektion erscheint.
  Renderer.renderReviewDue();
  const menuToggle = document.getElementById('menu-toggle');
  const sidebar = document.getElementById('sidebar');
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });
  }
  document.getElementById('reset-progress').addEventListener('click', () => {
    if (confirm('Fortschritt wirklich zurücksetzen?')) {
      Progress.reset();
      location.reload();
    }
  });
});
