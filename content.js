function hideBlockedJobs(blockedCompanies, blockedLocations) {
  const jobCards = document.querySelectorAll('div.artdeco-entity-lockup__subtitle');
  //   console.log(jobCards)

  jobCards.forEach(card => {
    const companyElement = card.querySelector('span');
    // console.log(companyElement)
    if (companyElement) {
      const companyName = companyElement.innerText.trim();
        // console.log("compnme", companyName )
      if (blockedCompanies.some(blocked => companyName.toLowerCase()== blocked.toLowerCase())) {
        companyElement.closest('li').style.display = "none"
      }
    }
  });

  const jobCardsForLocation = document.querySelectorAll('div.artdeco-entity-lockup__caption');

  //   console.log(jobCards)

  jobCardsForLocation.forEach(card => {
    const companyElement = card.querySelector('span');
    console.log(companyElement)
    if (companyElement) {
      const companyLocation = companyElement.innerText.trim();
      console.log("company location", companyLocation)
        // console.log("compnme", companyName )
      if (blockedLocations.some(blocked => companyLocation.toLowerCase().includes(blocked.toLowerCase()))) {
        companyElement.closest('div').closest('li').style.display = "none"
      }
    }
  });

}

function initBlocker() {
  chrome.storage.sync.get({ blockedCompanies: [], blockedLocations: [] }, (data) => {
    hideBlockedJobs(data.blockedCompanies, data.blockedLocations);

    // Observe dynamically loaded content
    const observer = new MutationObserver(() => {
      hideBlockedJobs(data.blockedCompanies, data.blockedLocations);
    });

    observer.observe(document.body, { childList: true, subtree: true });
  });
}

initBlocker();
