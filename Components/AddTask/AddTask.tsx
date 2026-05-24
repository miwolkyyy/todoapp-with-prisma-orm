"use client";
import { SubmitEventHandler, useState } from "react";
import { submitTask } from "@/Api/AddTasks";
import { useRouter } from "next/navigation";

import Modal from "../Modal/Modal";

function AddTask() {
  const [modal, setModal] = useState<boolean>(false);
  const router = useRouter();
  const [inVal, setInval] = useState<string>("");
  const handleSubmit: SubmitEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    await submitTask(inVal);
    setInval("");
    setModal(false);
    router.refresh();
  };
  return (
    <>
      <div className="w-full h-[45dvh] flex items-center justify-center bg-base-200  ">
        <button className="btn uppercase  bg-base-300 border-none shadow-base-content   hover:translate-x-0.5 hover:translate-y-0.5 transition-all hover:shadow-none" onClick={() => setModal(!modal)}>
          add task
        </button>
      </div>
      <Modal modal={modal}>
        <form onSubmit={handleSubmit} action="" className="flex flex-col items-center gap-2">
          <input value={inVal} onChange={(e) => setInval(e.target.value)} type="text" className="w-full border-4 text-xl p-1.5 outline-none" placeholder="......" />
          <button className="btn btn-block bg-base-200 text-base-100 text-base uppercase">save</button>
        </form>
      </Modal>
    </>
  );
}

export default AddTask;
