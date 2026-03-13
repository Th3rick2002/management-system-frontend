import {type ReactNode, useEffect, useRef } from "react";

interface ModalProps {
    title: string;
    isOpen: boolean;
    onClose: () => void;
    children: ReactNode;
}

export function ModalComponent({ title, isOpen, onClose, children }: ModalProps) {

    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        if (isOpen) {
            dialogRef.current?.showModal();
        } else {
            dialogRef.current?.close();
        }
    }, [isOpen]);

    return (
        <dialog ref={dialogRef} className="modal">

            <div className="modal-box">

                <h3 className="font-bold text-lg">{title}</h3>

                <div className="py-4">
                    {children}
                </div>

                <div className="modal-action">
                    <button className="btn" onClick={onClose}>
                        Cerrar
                    </button>
                </div>

            </div>

        </dialog>
    );
}