"use client";
import { useState } from "react";
import { FaRegEdit, FaTrash } from "react-icons/fa";
import Modal from "../Modal/Modal";
import { deleteData } from "@/Api/DeletedData";
import { useRouter } from "next/navigation";
import { editable } from "@/Api/edited";

function Buttons({ setFilled, filled, item }: any) {
  const [modal, setModal] = useState<boolean>(false);
  const [edit, setEdit] = useState<string>(item.tasks);
  const router = useRouter();

  const handleDelete = async (id: string) => {
    await deleteData(id);
    setFilled(!filled);
    router.refresh();
  };

  const HandleEdit = async () => {
    await editable({ item, edit });
    setFilled(!filled);
    router.refresh();
  };

  return (
    <div className="flex gap-2">
      <FaRegEdit size={20} onClick={() => setModal(!modal)} />
      <FaTrash size={20} onClick={() => handleDelete(item.id)} />
      <Modal modal={modal}>
        <form onSubmit={HandleEdit} action="" className="flex flex-col items-center gap-2">
          <input value={edit} onChange={(e) => setEdit(e.target.value)} type="text" className="w-full border-4 text-xl p-1.5 outline-none" placeholder="......" />
          <button className="btn btn-block bg-base-200 text-base-100 text-base uppercase">save</button>
        </form>
      </Modal>
    </div>
  );
}

export default Buttons;
