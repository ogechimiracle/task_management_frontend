'use client'

import {FaTimes} from "react-icons/fa"


interface ModelProps{
    title: String;
    onClose: () => void;
    children: React.ReactNode;
    openModal: ()=> void;
    width?: String;
    isOpen: boolean;
}

function Modal({ title, onClose, children, openModal, width, isOpen }: ModelProps){
    
    return(
        isOpen && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
                <div className={`bg-white rounded-lg p-6 relative ${width || 'w-[400px]'}`}>
                    <button onClick={onClose} className="absolute -top-4 right-4 text-gray-50 bg-black size-12 rounded-full grid place-content-center hover:text-red-700">
                        <FaTimes size={20} />
                    </button>
                    <p className="font-bold text-lg">{title}</p>
                    {children}
                </div>
            </div>
        )
    )
}

export default Modal;