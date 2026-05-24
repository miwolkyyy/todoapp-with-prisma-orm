import React from "react";

function Modal({ modal, children }: { modal: boolean; children?: React.ReactNode }) {
  return (
    <div>
      <dialog id="my_modal_2" className="modal" open={modal}>
        <div className="modal-box shadow-base-content">{children}</div>
        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>
    </div>
  );
}

export default Modal;
