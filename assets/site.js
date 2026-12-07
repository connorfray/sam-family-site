/* The SAM family landing page.
   Everything the owner has to fill in lives in this one object. */
var SITE = {
  // TODO(owner): your name as it should appear in "How this was built".
  OWNER_NAME: "the author",

  // TODO(owner): set to true once the repositories are public and the URLs below are right.
  // While false, the "Source code" buttons stay hidden and the footer lists plain names.
  REPO_LINKS_LIVE: false,

  // TODO(owner): confirm each repository URL. Names and publishing are not decided yet.
  REPOS: {
    runway: "https://github.com/connorfray/renewal-runway",        // TODO
    daybook: "https://github.com/connorfray/sam-daybook",          // TODO
    ask: "https://github.com/connorfray/renewal-math-mcp",         // TODO
    calculator: "https://github.com/connorfray/seat-cost-model",   // TODO
    lab: "https://github.com/connorfray/model-scorecard"           // TODO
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
