describe("Weather Dashboard", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("ana sayfa açılıyor", () => {
    cy.contains("Weather Dashboard").should("be.visible");
  });

  it("favorites sayfasına gider", () => {
    cy.contains("Favorites").click();

    cy.url().should("include", "/favorites");
    cy.contains("Favorite Cities").should("be.visible");
  });

  it("home sayfasına geri döner", () => {
    cy.contains("Favorites").click();
    cy.contains("Home").click();

    cy.location("pathname").should("eq", "/");
  });

  it("404 sayfasını gösterir", () => {
    cy.visit("/olmayan-sayfa");

    cy.contains("404").should("be.visible");
  });

  it("arama formunu gösterir", () => {
    cy.get('input[placeholder="Enter city name..."]').should("be.visible");
    cy.contains("Search").should("be.visible");
  });
  it("favori yoksa bilgi mesajı gösterir", () => {
    cy.contains("Favorites").click();

    cy.contains("No favorite cities").should("be.visible");
  });
});
