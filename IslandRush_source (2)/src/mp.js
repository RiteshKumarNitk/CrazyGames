// "Play with friends" lobby: create a private room, join with a 4-letter code, ready up.
// Room rules and the match itself live on the server (server/ko-server.mjs).
import { Platform } from './sdk.js';
import { KoNet, mpUrl } from './net.js';

const $ = (id) => document.getElementById(id);
const clean = (s) => String(s || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 16);

export class Lobby {
  constructor({ profile, saveName, onStart, onClose }) {
    this.profile = profile; this.saveName = saveName; this.onStart = onStart; this.onClose = onClose || (() => {});
    this.net = null; this.shown = false; this.inRoom = false; this.ready = false; this.busy = false; this.roomState = null;
    $('mpCreate').addEventListener('click', () => { this.enter('create'); });
    $('mpJoin').addEventListener('click', () => { this.enter('join'); });
    $('mpCode').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); this.enter('join'); } });
    $('mpName').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); this.enter('create'); } });
    $('mpReady').addEventListener('click', () => { this.toggleReady(); });
    $('mpLeave').addEventListener('click', () => { this.leaveRoom(); });
    $('mpBack').addEventListener('click', () => { this.back(); });
  }
  open() {
    if (this.shown) return;
    this.shown = true; this.inRoom = false; this.ready = false; this.busy = false; this.roomState = null;
    $('mpLobby').classList.remove('hidden');
    $('mpMenu').classList.remove('hidden'); $('mpRoom').classList.add('hidden');
    $('mpHead').textContent = 'Play with friends';
    $('mpNote').textContent = 'Private room for 2 to 4 friends. Bots fill the match.';
    $('mpName').value = clean(this.profile().name) || 'Player';
    let code = '';
    try { code = new URLSearchParams(location.search).get('room') || Platform.joinParam('room') || ''; } catch (e) { code = ''; }
    $('mpCode').value = clean(code).toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
    $('mpBack').classList.remove('hidden');
    $('mpStatus').textContent = '';
    this.updateButtons();
  }
  hide() { this.shown = false; $('mpLobby').classList.add('hidden'); }
  dropNet() {
    const net = this.net; this.net = null; this.inRoom = false;
    if (!net) return;
    try { net.leave(); } catch (e) { /* ignore */ }
    try { net.close(); } catch (e) { /* ignore */ }
    Platform.leftRoom();
  }
  status(t) { $('mpStatus').textContent = t || ''; }
  updateButtons() { $('mpCreate').disabled = !!this.busy; $('mpJoin').disabled = !!this.busy; }
  showMenu() {
    this.inRoom = false; this.busy = false; this.ready = false; this.roomState = null;
    $('mpMenu').classList.remove('hidden'); $('mpRoom').classList.add('hidden');
    $('mpHead').textContent = 'Play with friends';
    $('mpNote').textContent = 'Private room for 2 to 4 friends. Bots fill the match.';
    $('mpBack').classList.remove('hidden');
    this.updateButtons();
  }
  back() {
    if (this.busy) return;
    if (this.inRoom) { this.dropNet(); this.showMenu(); this.status(''); return; }
    this.dropNet(); this.hide(); this.onClose();
  }
  async enter(kind) {
    if (this.busy || !this.shown) return;
    const name = clean($('mpName').value) || 'Player';
    let code = '';
    if (kind === 'join') {
      code = clean($('mpCode').value).toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
      if (code.length !== 4) { this.status('Type the 4-letter room code.'); return; }
    }
    try { this.saveName(name); } catch (e) { /* ignore */ }
    const prof = this.profile();
    this.dropNet();
    this.busy = true; this.updateButtons();
    this.status(kind === 'create' ? 'Creating room...' : 'Joining room...');
    const net = new KoNet();
    this.net = net;
    const mine = () => this.net === net && this.shown;
    net.on('joined', () => {
      if (!mine()) return;
      this.busy = false; this.inRoom = true; this.ready = false;
      $('mpMenu').classList.add('hidden'); $('mpRoom').classList.remove('hidden');
      $('mpHead').textContent = 'Your room'; $('mpNote').textContent = 'Share the code with your friends.';
      $('mpBack').classList.add('hidden');
      this.status('');
      this.updateButtons();
    });
    net.on('room', (m) => {
      if (!mine()) return;
      this.roomState = m; this.renderRoom(m); this.updateRoom(m);
    });
    net.on('error', (m) => {
      if (!mine()) return;
      this.busy = false; this.updateButtons();
      if (!this.inRoom) this.dropNet();
      this.status((m && m.msg) || 'Something went wrong.');
    });
    net.on('round', (m) => {
      if (!this.shown || this.net !== net) return;
      this.handOff(net, m);
    });
    net.on('close', () => {
      if (this.net !== net) return;
      this.net = null; const was = this.inRoom; this.inRoom = false; this.busy = false;
      Platform.leftRoom();
      if (!this.shown) return;
      if (was) this.showMenu();
      this.updateButtons();
      this.status('Connection lost. Try again.');
    });
    try {
      await net.connect(mpUrl());
      net.enter(kind, { name, animal: prof.animal, color: prof.color }, code);
    } catch (e) {
      if (this.net === net) { this.dropNet(); this.busy = false; this.updateButtons(); }
      this.status(e && e.message ? e.message : 'Cannot reach the room server.');
    }
  }
  handOff(net, msg) {
    this.net = null; this.shown = false; this.inRoom = false; this.busy = false; this.roomState = null; this.ready = false;
    $('mpLobby').classList.add('hidden');
    Platform.leftRoom();
    if (this.onStart) this.onStart(net, msg);
  }
  toggleReady() {
    if (!this.net || !this.inRoom) return;
    this.ready = !this.ready;
    this.net.setReady(this.ready);
    this.updateReadyButton();
  }
  updateReadyButton() {
    const b = $('mpReady');
    if (!b) return;
    b.textContent = this.ready ? 'Not ready' : 'Ready';
    b.classList.toggle('green', !this.ready);
    b.classList.toggle('grey', this.ready);
  }
  leaveRoom() {
    this.dropNet();
    this.showMenu();
    this.status('');
  }
  renderRoom(m) {
    $('mpRoomCode').textContent = m.code;
    const ul = $('mpPlayers'); ul.innerHTML = '';
    const me = this.net ? this.net.seat : -1;
    for (const p of m.players) {
      const li = document.createElement('li');
      const dot = document.createElement('i'); dot.style.background = `#${(p.color >>> 0).toString(16).padStart(6, '0')}`;
      const nm = document.createElement('b'); nm.textContent = p.seat === me ? 'You' : p.name;
      const st = document.createElement('span'); st.textContent = p.ready ? 'Ready' : 'Not ready';
      if (p.ready) st.className = 'ok';
      li.append(dot, nm, st); ul.appendChild(li);
    }
    for (let s = m.players.length; s < 4; s++) {
      const li = document.createElement('li'); li.className = 'open';
      const nm = document.createElement('b'); nm.textContent = 'Open seat';
      li.appendChild(nm); ul.appendChild(li);
    }
    $('mpBots').textContent = m.phase === 'lobby' ? `Bots fill the other places: ${Math.max(0, 12 - m.players.length)} bots join round 1.` : '';
    if (m.phase === 'lobby') {
      const my = m.players.find((p) => p.seat === me);
      this.ready = !!(my && my.ready);
      this.updateReadyButton();
      this.status(m.players.every((p) => p.ready) ? 'All ready. Starting...' : 'Press Ready when you are set. When everyone is ready, the match starts.');
    }
  }
  updateRoom(m) {
    Platform.updateRoom(m.code, m.players.length < 4 && m.phase === 'lobby', { room: m.code });
  }
}
