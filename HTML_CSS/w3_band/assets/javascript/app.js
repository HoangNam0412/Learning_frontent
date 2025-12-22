var header = document.getElementById("header");
var mobileMenu = document.getElementById("mobile-menu");
var headerHeight = header.clientHeight;
mobileMenu.onclick = function () {
  var isClosed = header.clientHeight === headerHeight;
  if (isClosed) {
    header.style.height = "auto";
  } else {
    header.style.height = null;
  }
};
//tu dong dong khi chon menu
var menuItems = document.querySelectorAll('#nav li a[href*="#"]');
for (var i = 0; i < menuItems.length; i++) {
  var menuItem = menuItems[i];

  menuItem.onclick = function (event) {
    console.log(this);
    var isParentMenu =
      this.nextElementSibling &&
      this.nextElementSibling.classList.contains("subnav");
    if (isParentMenu) {
      event.preventDefault();
    } else {
      header.style.height = null;
    }
  };
}
const buyBtns = document.querySelectorAll(".js-buy-ticket");
const modal = document.querySelector(".js-modal");
const modalContainer = document.querySelector(".js-modal-container");
const modalClose = document.querySelector(".js-modal-close");
//ham hien thi modal mua ve (them class open vao modal)
function showBuyTicket() {
  modal.classList.add("open");
}
//ham an modal mua ve (go bo class open cua modal)
function hideBuyTicket() {
  modal.classList.remove("open");
}
//lap qua tung the button va nghe hanh vi click
for (const buyBtn of buyBtns) {
  buyBtn.addEventListener("click", showBuyTicket);
}
//nghe hanh vi click vao button close
modalClose.addEventListener("click", hideBuyTicket);
modal.addEventListener("click", hideBuyTicket);
modalContainer.addEventListener("click", function (event) {
  event.stopPropagation();
});
//xu ly nut pay
const payBtn = document.getElementById("buy-tickets");
payBtn.addEventListener("click", function () {
  alert("Thank you for purchasing!");
  modal.classList.remove("open");
});
