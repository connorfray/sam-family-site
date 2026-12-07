/* The SAM family landing page.
   Everything the page fills in lives in this one object. */
var SITE = {
  // The name shown in "How this was built".
  OWNER_NAME: "Connor Fray",

  // TODO(owner): set to true once the repositories are public and the URLs below are right.
  // While false, the "Source code" buttons stay hidden and the footer lists plain names.
  REPO_LINKS_LIVE: false,

  // The repository of each project.
  REPOS: {
    runway: "https://github.com/connorfray/sam-runway",
    daybook: "https://github.com/connorfray/sam-daybook",
    ask: "https://github.com/connorfray/sam-ask",
    agent: "https://github.com/connorfray/sam-agent",
    calculator: "https://github.com/connorfray/sam-seat-calculator",
    lab: "https://github.com/connorfray/sam-lab"
  }
};

(function () {
  "use strict";
  var i, nodes;

  nodes = document.querySelectorAll("[data-owner]");
  for (i = 0; i < nodes.length; i++) nodes[i].textContent = SITE.OWNER_NAME;

  if (SITE.REPO_LINKS_LIVE) {
    nodes = document.querySelectorAll("a.repo[data-repo]");
    for (i = 0; i < nodes.length; i++) {
      var url = SITE.REPOS[nodes[i].getAttribute("data-repo")];
      if (!url) continue;
      nodes[i].setAttribute("href", url);
      nodes[i].setAttribute("rel", "noopener");
      nodes[i].hidden = false;
    }
  }
})();
