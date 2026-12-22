jest.mock("web-push", () => ({ setVapidDetails: jest.fn(), sendNotification: jest.fn() }));
jest.mock("../src/services/internService", () => ({}));

const internCtrl = require("../src/controllers/internController");
const internService = jest.requireActual("../src/services/internService");

describe("удаление интерна отключено", () => {
  test("DELETE /interns/:id отвечает 405 и советует архивацию", async () => {
    const next = jest.fn();
    await internCtrl.deleteIntern({ params: { id: "x" } }, {}, next);
    expect(next).toHaveBeenCalledTimes(1);
    const err = next.mock.calls[0][0];
    expect(err.statusCode).toBe(405);
    expect(err.message).toContain("архивацию");
  });

  test("в сервисе нет физического удаления, архивация на месте", () => {
    expect(internService.deleteIntern).toBeUndefined();
    expect(typeof internService.archiveIntern).toBe("function");
  });
});
