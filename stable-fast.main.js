// Fast item load removed (v2.10.1). Intentionally empty: this file only switches off an older copy of the fast loader if one is still running in the tab, and deletes the item copy it saved on this device. It adds no timer and changes no list.
(function(){try{document.documentElement.setAttribute('data-posx-fast','off');}catch(e){}try{indexedDB.deleteDatabase('posx_fast');}catch(e){}})();
