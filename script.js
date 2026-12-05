const drawer = document.getElementById(mobile-menu);
    const closeDrawer = () = {
      if (drawer.matches(popover-open)) {
        drawer.hidePopover();
      }
    };

    drawer.querySelectorAll(a).forEach((link) = {
      link.addEventListener(click, closeDrawer);
    });