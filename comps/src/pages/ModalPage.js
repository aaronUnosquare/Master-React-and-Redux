import { useState } from "react";
import { FaRegWindowMaximize } from "react-icons/fa";
import Modal from "../components/Modal";
import Button from "../components/Button";

function ModalPage() {
  const [showModal, setShowModal] = useState(false);

  const handleClick = () => {
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
  };

  const actionBar = (
    <div>
      <Button primary onClick={handleClose}>
        I Accept
      </Button>
    </div>
  );

  const modal = (
    <Modal onClose={handleClose} actionBar={actionBar}>
      <p>Here is an important agreement for you to accept</p>
    </Modal>
  );

  return (
    <div className="relative">
      <Button primary onClick={handleClick}>
        <FaRegWindowMaximize />
        Open Modal
      </Button>
      {showModal && modal}
      <p className="mb-8">
        So, Jonathan, how was the pull-out? It&apos;s finger-lickin&apos; good.
        This is not yours to fix alone. You act like you&apos;re all alone out
        there in the world, but you&apos;re not. You&apos;re not alone. Mistakes
        have been made. Nancy, seriously, you&apos;re gonna be so cool now,
        it&apos;s ridiculous.
      </p>
      <p className="mb-8">
        So, Jonathan, how was the pull-out? It&apos;s finger-lickin&apos; good.
        This is not yours to fix alone. You act like you&apos;re all alone out
        there in the world, but you&apos;re not. You&apos;re not alone. Mistakes
        have been made. Nancy, seriously, you&apos;re gonna be so cool now,
        it&apos;s ridiculous.
      </p>
      <p className="mb-8">
        So, Jonathan, how was the pull-out? It&apos;s finger-lickin&apos; good.
        This is not yours to fix alone. You act like you&apos;re all alone out
        there in the world, but you&apos;re not. You&apos;re not alone. Mistakes
        have been made. Nancy, seriously, you&apos;re gonna be so cool now,
        it&apos;s ridiculous.
      </p>
      <p className="mb-8">
        So, Jonathan, how was the pull-out? It&apos;s finger-lickin&apos; good.
        This is not yours to fix alone. You act like you&apos;re all alone out
        there in the world, but you&apos;re not. You&apos;re not alone. Mistakes
        have been made. Nancy, seriously, you&apos;re gonna be so cool now,
        it&apos;s ridiculous.
      </p>
      <p className="mb-8">
        So, Jonathan, how was the pull-out? It&apos;s finger-lickin&apos; good.
        This is not yours to fix alone. You act like you&apos;re all alone out
        there in the world, but you&apos;re not. You&apos;re not alone. Mistakes
        have been made. Nancy, seriously, you&apos;re gonna be so cool now,
        it&apos;s ridiculous.
      </p>
      <p className="mb-8">
        So, Jonathan, how was the pull-out? It&apos;s finger-lickin&apos; good.
        This is not yours to fix alone. You act like you&apos;re all alone out
        there in the world, but you&apos;re not. You&apos;re not alone. Mistakes
        have been made. Nancy, seriously, you&apos;re gonna be so cool now,
        it&apos;s ridiculous.
      </p>
      <p className="mb-8">
        So, Jonathan, how was the pull-out? It&apos;s finger-lickin&apos; good.
        This is not yours to fix alone. You act like you&apos;re all alone out
        there in the world, but you&apos;re not. You&apos;re not alone. Mistakes
        have been made. Nancy, seriously, you&apos;re gonna be so cool now,
        it&apos;s ridiculous.
      </p>
      <p className="mb-8">
        So, Jonathan, how was the pull-out? It&apos;s finger-lickin&apos; good.
        This is not yours to fix alone. You act like you&apos;re all alone out
        there in the world, but you&apos;re not. You&apos;re not alone. Mistakes
        have been made. Nancy, seriously, you&apos;re gonna be so cool now,
        it&apos;s ridiculous.
      </p>
      <p className="mb-8">
        So, Jonathan, how was the pull-out? It&apos;s finger-lickin&apos; good.
        This is not yours to fix alone. You act like you&apos;re all alone out
        there in the world, but you&apos;re not. You&apos;re not alone. Mistakes
        have been made. Nancy, seriously, you&apos;re gonna be so cool now,
        it&apos;s ridiculous.
      </p>
      <p className="mb-8">
        So, Jonathan, how was the pull-out? It&apos;s finger-lickin&apos; good.
        This is not yours to fix alone. You act like you&apos;re all alone out
        there in the world, but you&apos;re not. You&apos;re not alone. Mistakes
        have been made. Nancy, seriously, you&apos;re gonna be so cool now,
        it&apos;s ridiculous.
      </p>
      <p className="mb-8">
        So, Jonathan, how was the pull-out? It&apos;s finger-lickin&apos; good.
        This is not yours to fix alone. You act like you&apos;re all alone out
        there in the world, but you&apos;re not. You&apos;re not alone. Mistakes
        have been made. Nancy, seriously, you&apos;re gonna be so cool now,
        it&apos;s ridiculous.
      </p>
      <p className="mb-8">
        So, Jonathan, how was the pull-out? It&apos;s finger-lickin&apos; good.
        This is not yours to fix alone. You act like you&apos;re all alone out
        there in the world, but you&apos;re not. You&apos;re not alone. Mistakes
        have been made. Nancy, seriously, you&apos;re gonna be so cool now,
        it&apos;s ridiculous.
      </p>
      <p className="mb-8">
        So, Jonathan, how was the pull-out? It&apos;s finger-lickin&apos; good.
        This is not yours to fix alone. You act like you&apos;re all alone out
        there in the world, but you&apos;re not. You&apos;re not alone. Mistakes
        have been made. Nancy, seriously, you&apos;re gonna be so cool now,
        it&apos;s ridiculous.
      </p>
      <p className="mb-8">
        So, Jonathan, how was the pull-out? It&apos;s finger-lickin&apos; good.
        This is not yours to fix alone. You act like you&apos;re all alone out
        there in the world, but you&apos;re not. You&apos;re not alone. Mistakes
        have been made. Nancy, seriously, you&apos;re gonna be so cool now,
        it&apos;s ridiculous.
      </p>
      <p className="mb-8">
        So, Jonathan, how was the pull-out? It&apos;s finger-lickin&apos; good.
        This is not yours to fix alone. You act like you&apos;re all alone out
        there in the world, but you&apos;re not. You&apos;re not alone. Mistakes
        have been made. Nancy, seriously, you&apos;re gonna be so cool now,
        it&apos;s ridiculous.
      </p>
      <p className="mb-8">
        So, Jonathan, how was the pull-out? It&apos;s finger-lickin&apos; good.
        This is not yours to fix alone. You act like you&apos;re all alone out
        there in the world, but you&apos;re not. You&apos;re not alone. Mistakes
        have been made. Nancy, seriously, you&apos;re gonna be so cool now,
        it&apos;s ridiculous.
      </p>
      <p className="mb-8">
        So, Jonathan, how was the pull-out? It&apos;s finger-lickin&apos; good.
        This is not yours to fix alone. You act like you&apos;re all alone out
        there in the world, but you&apos;re not. You&apos;re not alone. Mistakes
        have been made. Nancy, seriously, you&apos;re gonna be so cool now,
        it&apos;s ridiculous.
      </p>
      <p className="mb-8">
        So, Jonathan, how was the pull-out? It&apos;s finger-lickin&apos; good.
        This is not yours to fix alone. You act like you&apos;re all alone out
        there in the world, but you&apos;re not. You&apos;re not alone. Mistakes
        have been made. Nancy, seriously, you&apos;re gonna be so cool now,
        it&apos;s ridiculous.
      </p>
      <p className="mb-8">
        So, Jonathan, how was the pull-out? It&apos;s finger-lickin&apos; good.
        This is not yours to fix alone. You act like you&apos;re all alone out
        there in the world, but you&apos;re not. You&apos;re not alone. Mistakes
        have been made. Nancy, seriously, you&apos;re gonna be so cool now,
        it&apos;s ridiculous.
      </p>
      <p className="mb-8">
        So, Jonathan, how was the pull-out? It&apos;s finger-lickin&apos; good.
        This is not yours to fix alone. You act like you&apos;re all alone out
        there in the world, but you&apos;re not. You&apos;re not alone. Mistakes
        have been made. Nancy, seriously, you&apos;re gonna be so cool now,
        it&apos;s ridiculous.
      </p>
      <p className="mb-8">
        So, Jonathan, how was the pull-out? It&apos;s finger-lickin&apos; good.
        This is not yours to fix alone. You act like you&apos;re all alone out
        there in the world, but you&apos;re not. You&apos;re not alone. Mistakes
        have been made. Nancy, seriously, you&apos;re gonna be so cool now,
        it&apos;s ridiculous.
      </p>
      <p className="mb-8">
        So, Jonathan, how was the pull-out? It&apos;s finger-lickin&apos; good.
        This is not yours to fix alone. You act like you&apos;re all alone out
        there in the world, but you&apos;re not. You&apos;re not alone. Mistakes
        have been made. Nancy, seriously, you&apos;re gonna be so cool now,
        it&apos;s ridiculous.
      </p>
      <p className="mb-8">
        So, Jonathan, how was the pull-out? It&apos;s finger-lickin&apos; good.
        This is not yours to fix alone. You act like you&apos;re all alone out
        there in the world, but you&apos;re not. You&apos;re not alone. Mistakes
        have been made. Nancy, seriously, you&apos;re gonna be so cool now,
        it&apos;s ridiculous.
      </p>
      <p className="mb-8">
        So, Jonathan, how was the pull-out? It&apos;s finger-lickin&apos; good.
        This is not yours to fix alone. You act like you&apos;re all alone out
        there in the world, but you&apos;re not. You&apos;re not alone. Mistakes
        have been made. Nancy, seriously, you&apos;re gonna be so cool now,
        it&apos;s ridiculous.
      </p>
      <p className="mb-8">
        So, Jonathan, how was the pull-out? It&apos;s finger-lickin&apos; good.
        This is not yours to fix alone. You act like you&apos;re all alone out
        there in the world, but you&apos;re not. You&apos;re not alone. Mistakes
        have been made. Nancy, seriously, you&apos;re gonna be so cool now,
        it&apos;s ridiculous.
      </p>
      <p className="mb-8">
        So, Jonathan, how was the pull-out? It&apos;s finger-lickin&apos; good.
        This is not yours to fix alone. You act like you&apos;re all alone out
        there in the world, but you&apos;re not. You&apos;re not alone. Mistakes
        have been made. Nancy, seriously, you&apos;re gonna be so cool now,
        it&apos;s ridiculous.
      </p>
      <p className="mb-8">
        So, Jonathan, how was the pull-out? It&apos;s finger-lickin&apos; good.
        This is not yours to fix alone. You act like you&apos;re all alone out
        there in the world, but you&apos;re not. You&apos;re not alone. Mistakes
        have been made. Nancy, seriously, you&apos;re gonna be so cool now,
        it&apos;s ridiculous.
      </p>
      <p className="mb-8">
        So, Jonathan, how was the pull-out? It&apos;s finger-lickin&apos; good.
        This is not yours to fix alone. You act like you&apos;re all alone out
        there in the world, but you&apos;re not. You&apos;re not alone. Mistakes
        have been made. Nancy, seriously, you&apos;re gonna be so cool now,
        it&apos;s ridiculous.
      </p>
    </div>
  );
}

export default ModalPage;
