const char = document.querySelector('#insert');
document.addEventListener('keydown', (e) => {
    char.innerHTML = `<div class="key">
                <table>
  <tr>
    <th>Key</th>
    <th>Keycode</th>
    <th>Code</th>
  </tr>
  <tr>
    <td>${e.key === " " ? "space" : e.key} </td>
    <td> ${e.keyCode} </td>
    <td> ${e.code} </td>
  </tr>
 
</table>
</div>`
})