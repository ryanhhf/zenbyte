import './style.css'
import { tasks } from './tasks.js'

const taskTitleEl = document.getElementById('task-title');
const taskDescEl = document.getElementById('task-description');
const streakCountEl = document.getElementById('streak-count');
const completeBtn = document.getElementById('complete-btn');
const ambitiousBtn = document.getElementById('ambitious-btn');
const taskCard = document.querySelector('.task-card');

let currentTaskIndex = null;
let streak = 0;
let lastCompletedDate = null;

function init() {
  loadData();
  checkStreak();
  
  if (hasCompletedTaskToday()) {
    showCompletedState();
  } else {
    assignNewTask();
  }

  completeBtn.addEventListener('click', handleComplete);
  ambitiousBtn.addEventListener('click', assignNewTask);
}

function loadData() {
  streak = parseInt(localStorage.getItem('zenbyte_streak') || '0');
  lastCompletedDate = localStorage.getItem('zenbyte_last_date');
  streakCountEl.textContent = streak;
}

function saveData() {
  localStorage.setItem('zenbyte_streak', streak);
  localStorage.setItem('zenbyte_last_date', getTodayString());
}

function getTodayString() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

function checkStreak() {
  if (!lastCompletedDate) return;
  
  const today = new Date();
  today.setHours(0,0,0,0);
  
  const parts = lastCompletedDate.split('-');
  const lastDate = new Date(parts[0], parts[1], parts[2]);
  lastDate.setHours(0,0,0,0);

  const diffTime = Math.abs(today - lastDate);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 

  if (diffDays > 1) {
    streak = 0;
    streakCountEl.textContent = streak;
    localStorage.setItem('zenbyte_streak', streak);
  }
}

function hasCompletedTaskToday() {
  return lastCompletedDate === getTodayString();
}

function assignNewTask() {
  taskCard.classList.remove('completed-animation');
  completeBtn.classList.remove('hidden');
  ambitiousBtn.classList.add('hidden');
  
  const randomIndex = Math.floor(Math.random() * tasks.length);
  const task = tasks[randomIndex];
  currentTaskIndex = randomIndex;
  
  taskTitleEl.textContent = task.title;
  taskDescEl.textContent = task.description;
}

function showCompletedState() {
  taskTitleEl.textContent = "You're all done for today! 🎉";
  taskDescEl.textContent = "Great job keeping your digital life tidy. Enjoy the peace of mind, and see you tomorrow!";
  completeBtn.classList.add('hidden');
  ambitiousBtn.classList.remove('hidden');
  
  taskCard.classList.remove('completed-animation');
  // trigger reflow
  void taskCard.offsetWidth;
  taskCard.classList.add('completed-animation');
}

function handleComplete() {
  if (!hasCompletedTaskToday()) {
    streak++;
    streakCountEl.textContent = streak;
  }
  
  lastCompletedDate = getTodayString();
  saveData();
  
  showCompletedState();
}

document.addEventListener('DOMContentLoaded', init);
