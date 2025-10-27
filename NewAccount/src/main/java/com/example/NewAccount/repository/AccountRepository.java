package com.example.NewAccount.repository;

import com.example.NewAccount.entity.Account;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AccountRepository extends JpaRepository<Account, Long> {

    List<Account> findByEmail(String email);

    List<Account> findByFullName(String fullName);

}
