document.addEventListener("DOMContentLoaded", () => {
  // 🔗 Booking links for each plan
  const linksByPlan = {
    economy: [
      "https://www.makemytrip.com",
      "https://www.enjoyescapes.com",
      "https://www.expedia.com",
      "https://www.yatra.com",
      "https://www.cleartrip.com"
    ],

    // 🟤 YOUR PROVIDED PREMIUM LINKS
    premium: [
      "https://r.search.yahoo.com/rdclks/dWU9MjZiNGFubGtoMTg1dCZ1dD0xNzYyNjk3NDA1MjQ5JnVvPTgyNjY5OTAxMzg3NTg0Jmx0PTImcz0xJmVzPXA2eTBaYllMTUJqc2ZaQlpOczljSEQuTTdpdGdMM3c4cENjNEVMWVBiUy5VRlJJbFJyR0RDdm5uRTh1SGlyb0lJOVdRVkcyRlR6bE9OR2Mt/RV=2/RE=1765289405/RO=14/RU=https%3a%2f%2fwww.bing.com%2faclick%3fld%3de8SpQG05WbkoVa81LtS_jwuzVUCUx9ufgG67wZjwTsNWABOpt9I_s7s0LxWscL0Y__DDMHuG8MzHhRr1OZx-1YPWzEuH3mfAf9tYjPVgbaRrDKtfqOeymx6lkxzP_mvlhn71QQmHYNMH8w7-ojN8fBz49tt67vgEE1QtyvySEMvDNuz0EvlahJknrIGW_QvMYaxXlh2Yu8DkNaEc1sJKWYjgr9LHQ%26u%3daHR0cHMlM2ElMmYlMmZraXdpdGF4aS5jb20lMmZlbiUzZnV0bV9zb3VyY2UlM2RiaW5nJTI2dXRtX21lZGl1bSUzZGNwYyUyNnV0bV9jYW1wYWlnbiUzZGVuX3NlbWl0YXJnZXRfZ3NlYXJjaF9nbG9iYWwlMjZ1dG1fY29udGVudCUzZDEzMjI3MTQ3OTkzMDYyMzNfX2MlMjZ1dG1fdGVybSUzZDExNjA3Ml9ob3RlbCUyNTIwYWlycG9ydCUyNTIwc2h1dHRsZV8lMjZwYXAlM2Q1NTc1OTc3ZDhmM2I2JTI2bXNjbGtpZCUzZGNlZTE2YmZjMzJmNTEwZDg1NThlMDJlYzkyNDgzMmZm%26rlid%3dcee16bfc32f510d8558e02ec924832ff/RK=2/RS=_9oe7LlxMI_m.zJ7C.sgmmOpeeQ-",
      "https://r.search.yahoo.com/_ylt=AwrPpHm9oBBpCgIAIH27HAx.;_ylu=Y29sbwNzZzMEcG9zAzIEdnRpZAMEc2VjA3Ny/RV=2/RE=1763907005/RO=10/RU=https%3a%2f%2fmooncitytravels.com%2f/RK=2/RS=eyPJveb.lP891RIW7PmhTvO6oUg-",
      "https://r.search.yahoo.com/_ylt=AwrPpHm9oBBpCgIAIX27HAx.;_ylu=Y29sbwNzZzMEcG9zAzMEdnRpZAMEc2VjA3Ny/RV=2/RE=1763907005/RO=10/RU=https%3a%2f%2ftravelsaga.com%2f/RK=2/RS=dkjxF0qvP45oDGhlclMtgp4jwio-",
      "https://r.search.yahoo.com/_ylt=AwrPpHm9oBBpCgIAKX27HAx.;_ylu=Y29sbwNzZzMEcG9zAzYEdnRpZAMEc2VjA3Ny/RV=2/RE=1763907005/RO=10/RU=https%3a%2f%2fwww.taketours.com%2f/RK=2/RS=.ZaJrAT3Yhu6POccFh6Pd5Wc8s4-",
      "https://r.search.yahoo.com/rdclks/dWU9MjZiNGFubGtoMTg1dCZ1dD0xNzYyNjk3NDA1MjQ5JnVvPTc4MjAyOTYzNzEwMzU3Jmx0PTImcz0xJmVzPXRKT2pYZ05UcHJXQXUzMk9UUXA3QUNlQllxNF8zaVhHdTZGTklndE0yRXNOQXJwTXEwbkVUQ2JZNjJYMzdVbnVPTGNUOVpKS29fazFjdU0t/RV=2/RE=1765289405/RO=14/RU=https%3a%2f%2fwww.bing.com%2faclick%3fld%3de8sapIPC88ceN_qauG7bV2FTVUCUyFXL04qDVA0PsREEMcRsyAu59o9XVSVSwHUO4NSSzpmS4CGwRtSt1T6oN8UJsVYtl3xKDhcXbo-DJOorI5MR62G0UgmuY49IJ516ALWjiMADC2lDVl9KT-nn9ZyakbZk9yGl2sw6l8vunSiVqkTx_DQAkf4fAY8QMgdMuOitmoWenBJOLYbPHwSDmD7A1j8NA%26u%3daHR0cHMlM2ElMmYlMmZ3d3cuZ2V0eW91cmd1aWRlLmNvbSUyZnJleWtqYWhsaWQtbDE2Njg3NiUyZnByaXZhdGUtdG91cnMtdGMyMjElMmYlM2ZjbXAlM2RiaW5nJTI2YWRfaWQlM2Q3ODIwMjk2MzcxMDM1NyUyNmFkZ3JvdXBfaWQlM2QxMjUxMjQ0ODU0NjgzMjQwJTI2YmlkX21hdGNoX3R5cGUlM2RiYiUyNmNhbXBhaWduX2lkJTNkNDM0MTExNTM0JTI2ZGV2aWNlJTNkYyUyNmZlZWRfaXRlbV9pZCUzZCUyNmtleXdvcmQlM2R3d3cuZ2V0eW91cmd1aWRlLmNvbSUyNmxvY19pbnRlcmVzdF9tcyUzZCUyNmxvY19waHlzaWNhbF9tcyUzZDExNjA3MiUyNm1hdGNoX3R5cGUlM2RiJTI2bXNjbGtpZCUzZGRmZTIzNDc1ZTRjNzFkOTg3NjkxNWQ2NTQ0N2E3MWIwJTI2bmV0d29yayUzZG8lMjZwYXJ0bmVyX2lkJTNkQ0Q5NTElMjZ0YXJnZXRfaWQlM2RkYXQtMjMzMDAwMjU3ODQ1MTg0NSUzYWF1ZC04MDY0MTYyMjQlMjZ1dG1fYWRncm91cCUzZGN0JTI1M0Rkc2ElMjU3Q2ZuJTI1M0RmMSUyNnV0bV9jYW1wYWlnbiUzZGN0JTI1M0Rkc2ElMjU3Q2xuJTI1M0QyOSUyNTNBZW4lMjU3Q3RjJTI1M0RhbGwlMjZ1dG1fa2V5d29yZCUzZHd3dy5nZXR5b3VyZ3VpZGUuY29tJTI2dXRtX21lZGl1bSUzZHBhaWRfc2VhcmNoJTI2dXRtX3F1ZXJ5JTNkd2Vic2l0ZSUyNTIwZm9yJTI1MjBQcmVtaXVtJTI1MjBBZHZlbnR1cmUlMjUyMEluY2x1ZGVzJTI1MjA1LXN0YXIlMjUyMGhvdGVscyUyYyUyNTIwYWlycG9ydCUyNTIwdHJhbnNmZXJzJTJjJTI1MjBndWlkZWQlMjUyMGNpdHklMjUyMHRvdXJzJTJjJTI1MjBhbmQlMjUyMHRyYXZlbCUyNTIwaW5zdXJhbmNlLiUyNnV0bV9zb3VyY2UlM2RiaW5n%26rlid%3ddfe23475e4c71d9876915d65447a71b0/RK=2/RS=4wE7FFicNK8m4WNtQAXun3zbG3s-"
    ],

    luxury: [
      "https://www.luxuryretreats.com",
      "https://www.abercrombiekent.com",
      "https://www.virtuoso.com"
    ],

    corporate: [
      "https://corporatetraveller.com",
      "https://www.travelperk.com",
      "https://www.bcdtravel.com"
    ]
  };

  // 🔘 Modal elements
  const modal = document.getElementById("bookingModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalLinks = document.getElementById("modalLinks");
  const startBooking = document.getElementById("startBookingBtn");
  const closeModal = document.getElementById("closeModalBtn");

  let currentLinks = [];

  // 🟢 When Book Now is clicked
  document.querySelectorAll(".plan button").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const planEl = e.target.closest(".plan");
      const planType = planEl.dataset.plan;
      const planName = planEl.querySelector("h3").textContent;

      modalTitle.textContent = `${planName} - Booking Partners`;
      modalLinks.innerHTML = "";
      currentLinks = linksByPlan[planType] || [];

      if (currentLinks.length === 0) {
        modalLinks.innerHTML = "<li>No booking links available.</li>";
      } else {
        currentLinks.forEach((url) => {
          const li = document.createElement("li");
          const a = document.createElement("a");
          a.href = url;
          a.target = "_blank";
          a.textContent = url.slice(0, 60) + "...";
          li.appendChild(a);
          modalLinks.appendChild(li);
        });
      }

      modal.setAttribute("aria-hidden", "false");
    });
  });

  // 🟤 Start Booking → opens all links
  startBooking.addEventListener("click", () => {
    currentLinks.forEach((url) => window.open(url, "_blank"));
  });

  // 🔴 Close button
  closeModal.addEventListener("click", () => {
    modal.setAttribute("aria-hidden", "true");
  });

  // click outside modal closes it
  window.addEventListener("click", (e) => {
    if (e.target === modal) modal.setAttribute("aria-hidden", "true");
  });
});
