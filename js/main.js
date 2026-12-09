(function () {
  "use strict";

  // 1. Sticky header gets a soft shadow once the page is scrolled
  var header = document.querySelector("header");
  if (header) {
    var lift = function () { header.classList.toggle("lifted", window.scrollY > 8); };
    window.addEventListener("scroll", lift, { passive: true });
    lift();
  }

  // 2. Recipe videos: only one plays at a time, and closing a card pauses its video
  document.querySelectorAll(".watch").forEach(function (d) {
    d.addEventListener("toggle", function () {
      var v = d.querySelector("video");
      if (!d.open && v) { v.pause(); }
    });
  });
  document.addEventListener("play", function (e) {
    document.querySelectorAll("video").forEach(function (v) { if (v !== e.target) { v.pause(); } });
  }, true);

  // 3. Contact form: show a thank-you message (no server in this project)
  var contact = document.getElementById("contact-form");
  if (contact) {
    contact.addEventListener("submit", function (e) {
      e.preventDefault();
      var note = document.getElementById("contact-note");
      note.textContent = "Thank you, " + document.getElementById("fullname").value.trim() +
        ". This demo form does not send mail yet.";
      contact.reset();
    });
  }

  // 4. Blog: posts are kept in this browser with localStorage
  var form = document.getElementById("post-form");
  if (form) {
    var KEY = "ktamis-posts";
    var list = document.getElementById("my-posts");
    var note = document.getElementById("post-note");

    var load = function () {
      try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (err) { return []; }
    };
    var store = function (posts) {
      try { localStorage.setItem(KEY, JSON.stringify(posts)); return true; } catch (err) { return false; }
    };
    var mk = function (tag, text, cls) {
      var el = document.createElement(tag);
      if (text) { el.textContent = text; }
      if (cls) { el.className = cls; }
      return el;
    };

    var render = function () {
      var posts = load();
      list.textContent = "";
      posts.slice().reverse().forEach(function (p) {
        var art = mk("article", "", "post");
        art.append(
          mk("p", p.name + " · " + new Date(p.at).toLocaleDateString(), "meta"),
          mk("h3", p.title),
          mk("p", p.story)
        );
        var del = mk("button", "Delete", "link");
        del.type = "button";
        del.addEventListener("click", function () {
          if (del.textContent === "Delete") { del.textContent = "Click again to delete"; return; }
          store(load().filter(function (x) { return x.at !== p.at; }));
          render();
        });
        art.append(del);
        list.append(art);
      });
    };

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("post-name").value.trim();
      var title = document.getElementById("post-title").value.trim();
      var story = document.getElementById("post-story").value.trim();
      if (!name || !title || !story) { note.textContent = "Please add your name, a title and your experience."; return; }
      var posts = load();
      posts.push({ name: name, title: title, story: story, at: Date.now() });
      if (store(posts)) {
        form.reset();
        note.textContent = "Posted.";
        render();
      } else {
        note.textContent = "Your post could not be saved in this browser.";
      }
    });
    render();
  }
})();
