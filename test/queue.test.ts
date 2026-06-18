import {
  $,
  swal,
  removeSwal,
  $$,
  CLASS_NAMES,
  delay,
} from './utils';

const {
  MODAL,
  OVERLAY,
  MODAL_TITLE,
  MODAL_TEXT,
  BUTTON,
} = CLASS_NAMES;

afterEach(() => removeSwal());

describe("queue", () => {

  test("queue method exists on swal", () => {
    expect(typeof swal.queue).toBe("function");
  });

  test("returns a controller with expected methods", () => {
    const controller = swal.queue(["Step 1"]);
    
    expect(typeof controller.pause).toBe("function");
    expect(typeof controller.resume).toBe("function");
    expect(typeof controller.goTo).toBe("function");
    expect(typeof controller.getCurrentStep).toBe("function");
    expect(typeof controller.getTotalSteps).toBe("function");
    expect(typeof controller.isPaused).toBe("function");
  });

  test("shows steps in sequence", async () => {
    swal.queue([
      "Step 1",
      "Step 2",
      "Step 3",
    ]);

    await delay(50);
    
    expect($$(MODAL_TEXT).text()).toBe("Step 1");
    
    $(`.${BUTTON}--confirm`).click();
    await delay(50);
    
    expect($$(MODAL_TEXT).text()).toBe("Step 2");
    
    $(`.${BUTTON}--confirm`).click();
    await delay(50);
    
    expect($$(MODAL_TEXT).text()).toBe("Step 3");
  });

  test("getTotalSteps returns correct count", () => {
    const controller = swal.queue(["Step 1", "Step 2", "Step 3"]);
    expect(controller.getTotalSteps()).toBe(3);
  });

  test("getCurrentStep tracks progress", async () => {
    const controller = swal.queue([
      "Step 1",
      "Step 2",
      "Step 3",
    ]);

    await delay(50);
    expect(controller.getCurrentStep()).toBe(0);
    
    $(`.${BUTTON}--confirm`).click();
    await delay(50);
    expect(controller.getCurrentStep()).toBe(1);
    
    $(`.${BUTTON}--confirm`).click();
    await delay(50);
    expect(controller.getCurrentStep()).toBe(2);
  });

  test("pause stops the queue", async () => {
    const controller = swal.queue([
      "Step 1",
      "Step 2",
    ]);

    await delay(50);
    controller.pause();
    
    expect(controller.isPaused()).toBe(true);
    
    $(`.${BUTTON}--confirm`).click();
    await delay(50);
    
    expect(controller.getCurrentStep()).toBe(1);
    expect($$(OVERLAY).hasClass('swal-overlay--show-modal')).toBe(false);
  });

  test("resume continues the queue", async () => {
    const controller = swal.queue([
      "Step 1",
      "Step 2",
    ]);

    await delay(50);
    controller.pause();
    
    $(`.${BUTTON}--confirm`).click();
    await delay(50);
    
    expect($$(OVERLAY).hasClass('swal-overlay--show-modal')).toBe(false);
    
    controller.resume();
    await delay(50);
    
    expect($$(MODAL_TEXT).text()).toBe("Step 2");
    expect(controller.isPaused()).toBe(false);
  });

  test("goTo jumps to specific step", async () => {
    const controller = swal.queue([
      "Step 1",
      "Step 2",
      "Step 3",
      "Step 4",
    ]);

    await delay(50);
    controller.goTo(2);
    await delay(50);
    
    expect(controller.getCurrentStep()).toBe(2);
    expect($$(MODAL_TEXT).text()).toBe("Step 3");
  });

  test("goTo with invalid index does nothing", async () => {
    const controller = swal.queue([
      "Step 1",
      "Step 2",
    ]);

    await delay(50);
    controller.goTo(5);
    await delay(50);
    
    expect(controller.getCurrentStep()).toBe(0);
    expect($$(MODAL_TEXT).text()).toBe("Step 1");
    
    controller.goTo(-1);
    await delay(50);
    
    expect(controller.getCurrentStep()).toBe(0);
    expect($$(MODAL_TEXT).text()).toBe("Step 1");
  });

  test("calls onComplete when all steps are done", async () => {
    const onComplete = jest.fn();
    
    swal.queue([
      "Step 1",
      "Step 2",
    ], { onComplete });

    await delay(50);
    $(`.${BUTTON}--confirm`).click();
    await delay(50);
    $(`.${BUTTON}--confirm`).click();
    await delay(50);
    
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  test("accepts object options in steps", async () => {
    swal.queue([
      { title: "Title 1", text: "Text 1" },
      { title: "Title 2", text: "Text 2" },
    ]);

    await delay(50);
    
    expect($$(MODAL_TITLE).text()).toBe("Title 1");
    expect($$(MODAL_TEXT).text()).toBe("Text 1");
    
    $(`.${BUTTON}--confirm`).click();
    await delay(50);
    
    expect($$(MODAL_TITLE).text()).toBe("Title 2");
    expect($$(MODAL_TEXT).text()).toBe("Text 2");
  });

  test("handles mixed string and object steps", async () => {
    swal.queue([
      "Just text",
      { title: "With title", text: "and text" },
    ]);

    await delay(50);
    expect($$(MODAL_TEXT).text()).toBe("Just text");
    
    $(`.${BUTTON}--confirm`).click();
    await delay(50);
    
    expect($$(MODAL_TITLE).text()).toBe("With title");
    expect($$(MODAL_TEXT).text()).toBe("and text");
  });

});
