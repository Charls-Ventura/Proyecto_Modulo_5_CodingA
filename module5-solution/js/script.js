(function (global) {
  "use strict";

  var dc = {};
  var homeHtmlUrl = "snippets/home-snippet.html";
  var categoriesTitleHtml = "snippets/categories-title-snippet.html";
  var categoryHtml = "snippets/category-snippet.html";
  var menuItemsTitleHtml = "snippets/menu-items-title.html";
  var menuItemHtml = "snippets/menu-item.html";

  var defaultSnippets = {
    "snippets/home-snippet.html": `<div class="hero-box text-center text-lg-start">
  <div class="row align-items-center g-4">
    <div class="col-lg-7">
      <h1 class="hero-title">Welcome to David Chu's China Bistro</h1>
      <p class="mb-0">Fresh flavors, warm service, and a different surprise every time you click <strong>Specials</strong>.</p>
    </div>
    <div class="col-lg-5">
      <div class="notice-box text-dark">
        <p class="mb-2"><strong>Module 5 feature:</strong></p>
        <p class="mb-0">The Specials tile below now opens a <strong>random menu category</strong> instead of a fixed one.</p>
      </div>
    </div>
  </div>
</div>
<div class="row g-4">
  <div class="col-md-4">
    <a class="tile-link" href="#" onclick="$dc.loadMenuCategories(); return false;">
      <div class="tile-card">
        <div class="tile-image menu-bg"></div>
        <div class="tile-label">Menu</div>
      </div>
    </a>
  </div>
  <div class="col-md-4">
    <a class="tile-link" href="#" onclick="$dc.loadMenuItems({{randomCategoryShortName}}); return false;">
      <div class="tile-card">
        <div class="tile-image specials-bg"></div>
        <div class="tile-label">Specials</div>
      </div>
    </a>
  </div>
  <div class="col-md-4">
    <a class="tile-link" href="https://maps.google.com/?q=China+Bistro" target="_blank" rel="noopener noreferrer">
      <div class="tile-card">
        <div class="tile-image map-bg"></div>
        <div class="tile-label">Map</div>
      </div>
    </a>
  </div>
</div>`,
    "snippets/categories-title-snippet.html": `<div class="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
  <div>
    <h2 class="section-title mb-1">Menu Categories</h2>
    <p class="mb-0 text-muted">Choose a category to see its dishes.</p>
  </div>
  <a href="#" class="btn btn-outline-dark back-home-btn" onclick="$dc.loadHome(); return false;">Back to Home</a>
</div>
<div class="row g-4">`,
    "snippets/category-snippet.html": `<div class="col-md-6 col-lg-4">
  <div class="category-card p-4">
    <span class="short-name-badge mb-3">{{short_name}}</span>
    <h3 class="h4 mb-2">{{name}}</h3>
    <p class="text-muted mb-4">Explore the dishes in this category.</p>
    <a href="#" class="btn btn-primary" onclick="$dc.loadMenuItems('{{short_name}}'); return false;">View Items</a>
  </div>
</div>`,
    "snippets/menu-items-title.html": `<div class="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
  <div>
    <h2 class="section-title mb-1">{{name}}</h2>
    <p class="mb-0 text-muted">{{special_instructions}}</p>
  </div>
  <div class="d-flex gap-2">
    <a href="#" class="btn btn-outline-secondary" onclick="$dc.loadMenuCategories(); return false;">All Categories</a>
    <a href="#" class="btn btn-outline-dark back-home-btn" onclick="$dc.loadHome(); return false;">Home</a>
  </div>
</div>
<div class="row g-4">`,
    "snippets/menu-item.html": `<div class="col-md-6">
  <div class="menu-item-card p-4">
    <div class="d-flex justify-content-between align-items-start gap-3 mb-2">
      <div>
        <span class="short-name-badge">{{catShortName}}-{{short_name}}</span>
        <h3 class="h5 mt-3 mb-1">{{name}}</h3>
      </div>
      <div class="menu-item-price">{{price}}</div>
    </div>
    <p class="mb-0 text-muted">{{description}}</p>
  </div>
</div>`
  };


  var categories = [
    {
      short_name: "L",
      name: "Lunch",
      special_instructions: "Fast, flavorful dishes perfect for a midday break."
    },
    {
      short_name: "D",
      name: "Dinner",
      special_instructions: "Hearty favorites for a full evening meal."
    },
    {
      short_name: "S",
      name: "Sushi",
      special_instructions: "Fresh rolls and delicate bites prepared with care."
    },
    {
      short_name: "V",
      name: "Vegetarian",
      special_instructions: "Plant-forward dishes with bold flavor and texture."
    },
    {
      short_name: "DS",
      name: "Desserts",
      special_instructions: "Sweet finishes to complete your meal."
    }
  ];

  var menuData = {
    L: {
      category: categories[0],
      menu_items: [
        { short_name: "01", name: "Kung Pao Chicken", price: 10.95, description: "Tender chicken stir-fried with peanuts, peppers, and a lightly spicy sauce." },
        { short_name: "02", name: "Beef with Broccoli", price: 11.50, description: "Classic sliced beef tossed with fresh broccoli in savory brown sauce." },
        { short_name: "03", name: "Shrimp Fried Rice", price: 10.25, description: "Wok-fried rice with shrimp, egg, scallions, and vegetables." },
        { short_name: "04", name: "Orange Chicken Bowl", price: 10.75, description: "Crispy chicken glazed in a bright citrus sauce over steamed rice." }
      ]
    },
    D: {
      category: categories[1],
      menu_items: [
        { short_name: "01", name: "Peking Duck", price: 18.95, description: "Roasted duck served with pancakes, scallions, and sweet hoisin sauce." },
        { short_name: "02", name: "General Tso's Chicken", price: 14.95, description: "Crispy chicken pieces coated in a sweet and spicy glaze." },
        { short_name: "03", name: "Mongolian Beef", price: 15.25, description: "Tender beef stir-fried with scallions in a rich soy-garlic sauce." },
        { short_name: "04", name: "Seafood Lo Mein", price: 16.10, description: "Soft noodles tossed with shrimp, squid, and vegetables." }
      ]
    },
    S: {
      category: categories[2],
      menu_items: [
        { short_name: "01", name: "California Roll", price: 8.25, description: "Crab, cucumber, and avocado wrapped in seasoned rice." },
        { short_name: "02", name: "Spicy Tuna Roll", price: 9.10, description: "Fresh tuna mixed with spicy mayo and rolled with crisp cucumber." },
        { short_name: "03", name: "Salmon Nigiri", price: 11.45, description: "Silky salmon slices over pressed sushi rice." },
        { short_name: "04", name: "Dragon Roll", price: 12.30, description: "Eel and cucumber inside, avocado layered on top." }
      ]
    },
    V: {
      category: categories[3],
      menu_items: [
        { short_name: "01", name: "Vegetable Dumplings", price: 7.95, description: "Steamed dumplings stuffed with cabbage, mushroom, and carrot." },
        { short_name: "02", name: "Mapo Tofu", price: 10.90, description: "Silky tofu in a bold, peppery bean sauce." },
        { short_name: "03", name: "Buddha's Delight", price: 11.20, description: "Mixed vegetables, tofu, and glass noodles in light garlic sauce." },
        { short_name: "04", name: "Eggplant in Garlic Sauce", price: 10.60, description: "Soft eggplant finished in a sweet and savory garlic glaze." }
      ]
    },
    DS: {
      category: categories[4],
      menu_items: [
        { short_name: "01", name: "Sesame Balls", price: 5.25, description: "Golden fried rice balls filled with sweet red bean paste." },
        { short_name: "02", name: "Mango Pudding", price: 4.95, description: "Smooth chilled pudding with bright mango flavor." },
        { short_name: "03", name: "Fried Banana", price: 5.40, description: "Crispy banana slices finished with honey drizzle." },
        { short_name: "04", name: "Lychee Sorbet", price: 4.75, description: "Refreshing frozen dessert with floral lychee notes." }
      ]
    }
  };

  function insertHtml(selector, html) {
    var targetElem = document.querySelector(selector);
    targetElem.innerHTML = html;
  }

  function showLoading(selector) {
    var html = '<div class="loading-box"><div class="spinner-border text-warning mb-3" role="status"></div><p class="mb-0">Loading...</p></div>';
    insertHtml(selector, html);
  }

  function insertProperty(string, propName, propValue) {
    var propToReplace = "{{" + propName + "}}";
    return string.replace(new RegExp(propToReplace, "g"), propValue);
  }

  function getSnippet(path) {
    return fetch(path)
      .then(function (response) {
        if (!response.ok) {
          throw new Error("Snippet fetch failed");
        }
        return response.text();
      })
      .catch(function () {
        return defaultSnippets[path] || "";
      });
  }

  document.addEventListener("DOMContentLoaded", function () {
    dc.loadHome();
  });

  dc.loadHome = function () {
    showLoading("#main-content");
    buildAndShowHomeHTML(categories);
  };

  dc.loadRandomSpecial = function () {
    var chosenCategoryShortName = chooseRandomCategory(categories).short_name;
    dc.loadMenuItems(chosenCategoryShortName);
  };

  function buildAndShowHomeHTML(categoriesArray) {
    getSnippet(homeHtmlUrl).then(function (homeHtml) {
      var chosenCategoryShortName = chooseRandomCategory(categoriesArray).short_name;
      var homeHtmlToInsertIntoMainPage = insertProperty(
        homeHtml,
        "randomCategoryShortName",
        "'" + chosenCategoryShortName + "'"
      );
      insertHtml("#main-content", homeHtmlToInsertIntoMainPage);
    });
  }

  function chooseRandomCategory(categoriesArray) {
    var randomArrayIndex = Math.floor(Math.random() * categoriesArray.length);
    return categoriesArray[randomArrayIndex];
  }

  dc.loadMenuCategories = function () {
    showLoading("#main-content");
    Promise.all([
      getSnippet(categoriesTitleHtml),
      getSnippet(categoryHtml)
    ]).then(function (snippets) {
      var titleSnippet = snippets[0];
      var categorySnippet = snippets[1];
      var finalHtml = titleSnippet;
      for (var i = 0; i < categories.length; i++) {
        var html = categorySnippet;
        html = insertProperty(html, "name", categories[i].name);
        html = insertProperty(html, "short_name", categories[i].short_name);
        finalHtml += html;
      }
      finalHtml += "</div>";
      insertHtml("#main-content", finalHtml);
    });
  };

  dc.loadMenuItems = function (categoryShort) {
    showLoading("#main-content");
    Promise.all([
      getSnippet(menuItemsTitleHtml),
      getSnippet(menuItemHtml)
    ]).then(function (snippets) {
      var categoryMenuItems = menuData[categoryShort];
      if (!categoryMenuItems) {
        insertHtml("#main-content", '<div class="notice-box">Category not found.</div>');
        return;
      }

      var titleSnippet = snippets[0];
      var itemSnippet = snippets[1];
      titleSnippet = insertProperty(titleSnippet, "name", categoryMenuItems.category.name);
      titleSnippet = insertProperty(titleSnippet, "special_instructions", categoryMenuItems.category.special_instructions);

      var finalHtml = titleSnippet;
      var menuItems = categoryMenuItems.menu_items;

      for (var i = 0; i < menuItems.length; i++) {
        var html = itemSnippet;
        html = insertProperty(html, "catShortName", categoryShort);
        html = insertProperty(html, "short_name", menuItems[i].short_name);
        html = insertProperty(html, "name", menuItems[i].name);
        html = insertProperty(html, "description", menuItems[i].description);
        html = insertProperty(html, "price", "$" + menuItems[i].price.toFixed(2));
        finalHtml += html;
      }

      finalHtml += "</div>";
      insertHtml("#main-content", finalHtml);
    });
  };

  global.$dc = dc;
})(window);
