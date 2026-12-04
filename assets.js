let assets = [
  {
    assetId: "AST-001",
    category: "Laptop",
    serialNumber: "DELL-1123",
    status: "Available",
    location: "Office A",
  },
  {
    assetId: "AST-002",
    category: "Monitor",
    serialNumber: "Benq-1022",
    status: "Assigned",
    location: "Office B",
  },
  {
    assetId: "AST-003",
    category: "Desktop",
    serialNumber: "HP-0048",
    status: "Maintenance",
    location: "Repair Room",
  },
  {
    assetId: "AST-004",
    category: "Printer",
    serialNumber: "CAN-0201",
    status: "Assigned",
    location: "Office B",
  },
  {
    assetId: "AST-005",
    category: "Laptop",
    serialNumber: "HP-0056",
    status: "Available",
    location: "Office A",
  },
];

let editingAssetId = null;
let selectedAssetId = null;

const tableBody = document.getElementById("assetTableBody");
const emptyMessage = document.getElementById("emptyMessage");
function renderAssets(data = assets) {
  tableBody.replaceChildren();
  emptyMessage.hidden = data.length !== 0;
  data.forEach((asset) => {
    const row = document.createElement("tr");

    const fields = [
      asset.assetId,
      asset.category,
      asset.serialNumber,
      asset.location,
    ];

    fields.slice(0, 3).forEach((value) => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });

    const statusCell = document.createElement("td");
    const statusLabel = document.createElement("span");

    statusLabel.textContent = asset.status;
    statusLabel.className = "status status-" + asset.status.toLowerCase();

    statusCell.appendChild(statusLabel);
    row.appendChild(statusCell);

    const locationCell = document.createElement("td");
    locationCell.textContent = asset.location;
    row.appendChild(locationCell);

    const actionCell = document.createElement("td");
    const editButtom = document.createElement("button");

    editButtom.textContent = "Edit";
    editButtom.className = "edit-btn";
    editButtom.dataset.action = "edit";
    editButtom.dataset.id = asset.assetId;

    const deleteButton = document.createElement("button");

    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";
    deleteButton.dataset.action = "delete";
    deleteButton.dataset.id = asset.assetId;

    actionCell.append(editButtom, deleteButton);

    row.appendChild(actionCell);

    tableBody.appendChild(row);
  });
}

renderAssets();


const searchInput = document.getElementById("searchInput");

const categoryFilter =
    document.getElementById("categoryFilter");

const statusFilter =
    document.getElementById("statusFilter");


function filterAssets() {

    const searchValue =
        searchInput.value.toLowerCase().trim();

    const selectedCategory = categoryFilter.value;

    const selectedStatus = statusFilter.value;

    const filteredAssets = assets.filter(asset => {

        const matchesSearch = [
            asset.assetId,
            asset.category,
            asset.serialNumber,
            asset.location
        ].some(value =>
            value.toLowerCase().includes(searchValue)
        );

        const matchesCategory =
            !selectedCategory ||
            asset.category === selectedCategory;

        const matchesStatus =
            !selectedStatus ||
            asset.status === selectedStatus;

        return (
            matchesSearch &&
            matchesCategory &&
            matchesStatus
        );

    });

    renderAssets(filteredAssets);
}

searchInput.addEventListener("input", filterAssets);


categoryFilter.addEventListener("change", filterAssets);

statusFilter.addEventListener("change", filterAssets);


const assetModal = document.getElementById("assetModal");

const assetForm = document.getElementById("assetForm");

const addAssetBtn = document.getElementById("addAssetBtn");

const cancelBtn = document.getElementById("cancelBtn");

const modalTitle = document.getElementById("modalTitle");

const formError = document.getElementById("formError");

const assetIdInput = document.getElementById("assetId");
const categoryInput = document.getElementById("category");
const serialInput = document.getElementById("serialNumber");
const statusInput = document.getElementById("status");
const locationInput = document.getElementById("location");

addAssetBtn.addEventListener("click", () => {

    editingAssetId = null;

    assetForm.reset();

    formError.textContent = "";

    modalTitle.textContent = "Add New Asset";

    assetModal.hidden = false;

});

cancelBtn.addEventListener("click", () => {

    assetModal.hidden = true;

    assetForm.reset();

    formError.textContent = "";

});


assetForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const assetId = assetIdInput.value.trim().toUpperCase();

    const category = categoryInput.value;

    const serialNumber = serialInput.value.trim();

    const status = statusInput.value;

    const location = locationInput.value.trim();

    if (
        !assetId ||
        !category ||
        !serialNumber ||
        !status ||
        !location
    ) {
        formError.textContent =
            "Please fill in all required fields.";
        return;
    }

    if (!/^[A-Z0-9-]{3,20}$/.test(assetId)) {

        formError.textContent =
            "Asset ID must contain 3-20 letters, numbers or hyphens.";

        return;
    }

    const duplicateId = assets.some(asset =>
        asset.assetId.toLowerCase() === assetId.toLowerCase() &&
        asset.assetId !== editingAssetId
    );

    if (duplicateId) {

        formError.textContent =
            "This Asset ID already exists.";

        return;
    }

    const duplicateSerial = assets.some(asset =>
        asset.serialNumber.toLowerCase() === serialNumber.toLowerCase() &&
        asset.assetId !== editingAssetId
    );

    if (duplicateSerial) {

        formError.textContent =
            "This serial number already exists.";

        return;
    }

    const assetData = {
        assetId,
        category,
        serialNumber,
        status,
        location
    };

    if (editingAssetId !== null) {

        const index = assets.findIndex(
            asset => asset.assetId === editingAssetId
        );

        if (index === -1) {
            formError.textContent =
                "The asset could not be found.";
            return;
        }

        assets[index] = assetData;

    }

    else {

        assets.push(assetData);

    }

    assetModal.hidden = true;

    assetForm.reset();

    formError.textContent = "";

    editingAssetId = null;

    filterAssets();

});


function editAsset(assetId) {

    const asset = assets.find(
        item => item.assetId === assetId
    );

    if (!asset) {
        return;
    }

    editingAssetId = asset.assetId;

    assetIdInput.value = asset.assetId;

    categoryInput.value = asset.category;

    serialInput.value = asset.serialNumber;

    statusInput.value = asset.status;

    locationInput.value = asset.location;

    modalTitle.textContent = "Edit Asset";

    formError.textContent = "";

    assetModal.hidden = false;

}

tableBody.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button) return;

    const assetId = button.dataset.id;

    if (button.dataset.action === "edit") {

        editAsset(assetId);

    }

    if (button.dataset.action === "delete") {

        openDeleteModal(assetId);

    }

});


const deleteModal = document.getElementById("deleteModal");

const confirmDeleteBtn =
    document.getElementById("confirmDeleteBtn");

const cancelDeleteBtn =
    document.getElementById("cancelDeleteBtn");


function openDeleteModal(assetId) {

    selectedAssetId = assetId;

    deleteModal.hidden = false;

}

confirmDeleteBtn.addEventListener("click", function() {

    if (selectedAssetId === null) return;

    const index = assets.findIndex(
        asset => asset.assetId === selectedAssetId
    );

    if (index !== -1) {

        assets.splice(index, 1);

    }

    selectedAssetId = null;

    deleteModal.hidden = true;

    filterAssets();

});

cancelDeleteBtn.addEventListener("click", function() {

    selectedAssetId = null;

    deleteModal.hidden = true;

});



