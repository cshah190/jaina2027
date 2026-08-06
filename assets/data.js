/* JAINA Convention 2027 — shared content loader.
   Reads a CSV file from /data into a list of row-objects keyed by the header names.
   Editors edit the CSV files (like spreadsheets); pages call loadCSV() to turn them
   into on-page content. The page design never needs to be touched.

   loadCSV() fetches the CSV when the site is served over http (live site, local server).
   If that's blocked — e.g. the page was opened directly as a file (file://) — it falls
   back to data/data-bundle.js (an offline copy built by tools/build_data_js.py). */
(function(){
  // Minimal CSV parser: handles quoted fields and commas/newlines inside quotes.
  function parseCSV(text){
    var rows=[], row=[], field='', inQ=false;
    for(var i=0;i<text.length;i++){
      var c=text[i];
      if(inQ){
        if(c==='"'&&text[i+1]==='"'){field+='"';i++;}
        else if(c==='"'){inQ=false;}
        else field+=c;
      } else {
        if(c==='"') inQ=true;
        else if(c===','){row.push(field);field='';}
        else if(c==='\n'){row.push(field);rows.push(row);row=[];field='';}
        else if(c==='\r'){/* ignore */}
        else field+=c;
      }
    }
    if(field.length||row.length){row.push(field);rows.push(row);}
    return rows.filter(function(r){return r.some(function(v){return v.trim()!=='';});});
  }
  // Turn raw CSV text into an array of objects, one per data row.
  function toObjects(text){
    var rows=parseCSV(text);
    if(rows.length<2) return [];
    var head=rows[0].map(function(h){return h.trim().toLowerCase();});
    return rows.slice(1).map(function(cols){
      var o={}; head.forEach(function(h,i){o[h]=(cols[i]||'').trim();}); return o;
    });
  }
  // Escape text so content can never inject markup into the design.
  window.escHTML = function(s){var d=document.createElement('div');d.textContent=(s==null?'':s);return d.innerHTML;};
  // loadCSV(path) -> Promise resolving to an array of objects, one per data row.
  window.loadCSV = function(path){
    var name=path.split('/').pop();
    function fromBundle(){
      if(window.JAINA_CSV && window.JAINA_CSV[name]!=null){ return toObjects(window.JAINA_CSV[name]); }
      return [];
    }
    return fetch(path,{cache:'no-store'})
      .then(function(r){ if(!r.ok){throw new Error('http '+r.status);} return r.text(); })
      .then(function(text){ return toObjects(text); })
      .catch(function(){ return fromBundle(); });
  };
})();
