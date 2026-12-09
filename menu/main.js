import { cartItems, menuCategories } from "../data/items.js";
import { rl } from "../index.js";
import verifyUserInput from "../utils/verification.js";

const tanya = (pertanyaan) => {
  return rl.question(pertanyaan);
};

const addToCart = (obj, quantity) => {
  const exist = cartItems.find((item) => item.name === obj.name);
  if (exist) {
    exist.quantity += quantity;
  } else {
    cartItems.push({ ...obj, quantity });
  }
};

const tanyaPesanan = async () => {
  while (true) {
    const value = await tanya(
      "Apakah anda ingin lanjut berbelanja ? (ya/tidak) : ",
    );
    const pilihan = value.trim().toLowerCase();

    switch (pilihan) {
      case "ya":
      case "y":
        return true;
      case "tidak":
      case "t":
        console.clear();
        return false;
      default:
        console.log("Pilihan tidak ditemukan");
    }
  }
};

const daftarMenu = async (category) => {
  console.clear();
  console.log("============================================");
  console.log(`| ${category.toUpperCase().padEnd(40)} |`);
  console.log("============================================");

  const categoryObj = menuCategories.find((item) => item[category]);
  const allMenu = categoryObj[category];

  allMenu.forEach((item, index) => {
    const namaMenu = `${index + 1}. ${item.name}`.padEnd(24);
    const hargaMenu = `Rp.${item.price.toLocaleString("id-ID")}`.padEnd(13);

    console.log(`| ${namaMenu} | ${hargaMenu} |`);
  });

  console.log("============================================");
  console.log(
    `[Info: Menampilkan 1-${allMenu.length} dari ${allMenu.length} item]`,
  );

  const pilihMenu = (await tanya("Pilih menu pilihan anda : ")).trim();

  const menuIndex = verifyUserInput.menuItem(pilihMenu, allMenu.length);
  const item = allMenu[menuIndex];

  if (item) {
    console.log(`Menu dipilih: ${item.name}`);
    const pilihQty = await tanya("Masukan jumlah item : ");
    const quantity = parseInt(pilihQty.trim());

    if (verifyUserInput.quantiy(quantity)) {
      addToCart(item, quantity);
      console.log("Berhasil ditambahkan ke Keranjang!");
    } else {
      console.log("Jumlah tidak valid, masukkan minimal 1");
    }
  } else {
    console.log("Pilihan tidak ada!!");
  }

  return await tanyaPesanan();
};

const menuSelection = async () => {
  const categoryMenu = {
    1: "Sarapan Pagi",
    2: "Daging Sapi",
    3: "Ayam",
    4: "Ikan",
    5: "Minuman",
    6: "Makanan Penutup",
    7: "Happy Meal",
    8: "Camilan",
  };
  const categoryKey = {
    1: "sarapanPagi",
    2: "dagingSapi",
    3: "ayam",
    4: "ikan",
    5: "minuman",
    6: "makananPenutup",
    7: "happyMeal",
    8: "camilan",
  };

  while (true) {
    console.clear();
    console.log("|=================================|");
    console.log("|          KATEGORI MENU          |");
    console.log("|=================================|");

    for (const [key, val] of Object.entries(categoryMenu)) {
      console.log(`| ${key}. ${val.padEnd(29)}|`);
    }

    console.log("|=================================|");

    const input = (await tanya("Pilih Kategori : ")).trim();

    if (input === "") {
      return cartItems; // Mengembalikan cartItems saat keluar
    }

    if (categoryKey[input]) {
      const lanjut = await daftarMenu(categoryKey[input]);
      if (!lanjut) return cartItems;
    } else {
      console.log("Kategori tidak ada");
      await tanya("Tekan enter utk kembali ");
    }
  }
};

export { menuSelection };
