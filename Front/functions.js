
export function btnSweetAlert(parm) {
  Swal.fire({
    title: parm.title,
    icon: parm.icon,
    draggable: true
  });
}