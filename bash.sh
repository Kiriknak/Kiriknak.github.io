#!/bin/bash
set -euo pipefail

if [ "$(id -u)" -ne 0 ]; then
  echo "Error: This script must be run as root." >&2
  exit 1
fi

apt update -y || { echo "Error: apt update failed." >&2; exit 1; }
apt upgrade -y || { echo "Error: apt upgrade failed." >&2; exit 1; }

apt purge roc* -y || { echo "Error: failed to purge roc packages." >&2; exit 1; }
apt update -y || { echo "Error: apt update failed after purge." >&2; exit 1; }
apt install linux-generic-hwe-18.04 -y || { echo "Error: failed to install linux-generic-hwe-18.04." >&2; exit 1; }
apt upgrade -y || { echo "Error: apt upgrade failed." >&2; exit 1; }

DRIVER_URL="https://drivers.amd.com/drivers/linux/19.50/amdgpu-pro-19.50-967956-ubuntu-18.04.tar.xz"
DRIVER_ARCHIVE="amdgpu-pro-19.50-967956-ubuntu-18.04.tar.xz"
DRIVER_DIR="amdgpu-pro-19.50-967956-ubuntu-18.04"

wget "$DRIVER_URL" --referer https://www.amd.com/en/support/kb/release-notes/rn-rad-lin-19-50-unified -O "$DRIVER_ARCHIVE" || { echo "Error: failed to download AMD driver." >&2; exit 1; }
tar -Jxvf "$DRIVER_ARCHIVE" || { echo "Error: failed to extract AMD driver archive." >&2; exit 1; }

if [ ! -d "$DRIVER_DIR" ]; then
  echo "Error: expected directory '$DRIVER_DIR' not found after extraction." >&2
  exit 1
fi

cd "$DRIVER_DIR" || { echo "Error: failed to change to driver directory." >&2; exit 1; }
./amdgpu-pro-install -y --opencl=pal,legacy,rocm --headless --no-dkms || { echo "Error: AMD GPU driver installation failed." >&2; exit 1; }

MINER_URL="https://github.com/todxx/teamredminer/releases/download/0.8.1.1/teamredminer-v0.8.1.1-linux.tgz"
MINER_ARCHIVE="teamredminer-v0.8.1.1-linux.tgz"

wget "$MINER_URL" -O "$MINER_ARCHIVE" || { echo "Error: failed to download teamredminer." >&2; exit 1; }
tar xvf "$MINER_ARCHIVE" || { echo "Error: failed to extract teamredminer archive." >&2; exit 1; }

echo "Setup completed successfully."
